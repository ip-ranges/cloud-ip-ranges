#!/usr/bin/env node
// Fetch every provider's official feed and write, for each provider:
//   providers/<id>/README.md         details, stats, recent changes, downloads, examples
//   providers/<id>/<id>.txt          every CIDR (IPv4 + IPv6), one per line
//   providers/<id>/<id>-ipv4.txt     IPv4 only
//   providers/<id>/<id>-ipv6.txt     IPv6 only
//   providers/<id>/<id>-merged.txt   fewest CIDRs covering the same addresses (for firewalls)
//   providers/<id>/<id>.json         every range with services and regions
//   providers/<id>/<id>.csv          the same as CSV
// plus categories/<category>/ and all/ (same files, combined), providers.json (index),
// changelog.json + CHANGELOG.md, and the provider tables in README.md.
//
// Usage: node scripts/update.mjs [--only aws,cloudflare]
// Env:   ALLOW_SHRINK=1 accepts a feed that lost more than half its ranges.
// No dependencies. Node.js 18 or newer.

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { categories, providers } from './providers.mjs';
import { aggregate, compareParsed, parseCidr } from './cidr.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PROVIDERS_DIR = join(ROOT, 'providers');
const REPO = 'ip-ranges/cloud-ip-ranges';
const RAW = `https://raw.githubusercontent.com/${REPO}/main`;
const CDN = `https://cdn.jsdelivr.net/gh/${REPO}@main`;
const MIN_RATIO = 0.5;          // sanity guard: reject a feed that suddenly loses more than half its ranges
const CHANGELOG_KEEP = 1000;    // entries kept in changelog.json
const CHANGELOG_CIDRS = 25;     // CIDRs listed per entry (counts are always complete)
const today = new Date().toISOString().slice(0, 10);

const onlyArg = process.argv.find((a) => a.startsWith('--only'));
const only = onlyArg
  ? (onlyArg.includes('=') ? onlyArg.split('=')[1] : process.argv[process.argv.indexOf(onlyArg) + 1]).split(',')
  : null;

// ---------------------------------------------------------------- helpers

async function readJson(path) {
  try { return JSON.parse(await readFile(path, 'utf8')); } catch { return null; }
}

async function write(path, content) {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, content);
}

const num = (n) => Number(n).toLocaleString('en-US');
const csvCell = (v) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
const txt = (list) => (list.length ? `${list.join('\n')}\n` : '');

// One range per line keeps git diffs small and readable.
function jsonWithRangesPerLine(meta, ranges) {
  const head = JSON.stringify(meta, null, 2).replace(/\n}$/, '');
  const body = ranges.map((r) => `    ${JSON.stringify(r)}`).join(',\n');
  return `${head},\n  "ranges": [\n${body}\n  ]\n}\n`;
}

/** Validate, normalize, de-duplicate and sort rows into ranges. */
export function buildRanges(rows) {
  const byCidr = new Map();
  let invalid = 0;
  for (const row of rows) {
    const parsed = parseCidr(row.cidr);
    if (!parsed) { invalid++; continue; }
    let entry = byCidr.get(parsed.cidr);
    if (!entry) {
      entry = { parsed, services: new Set(), regions: new Set() };
      byCidr.set(parsed.cidr, entry);
    }
    if (row.service) entry.services.add(String(row.service).trim());
    if (row.region) entry.regions.add(String(row.region).trim());
  }
  const ranges = [...byCidr.values()]
    .sort((a, b) => compareParsed(a.parsed, b.parsed))
    .map((e) => ({
      cidr: e.parsed.cidr,
      ip_version: e.parsed.version,
      services: [...e.services].filter(Boolean).sort(),
      regions: [...e.regions].filter(Boolean).sort(),
    }));
  return { ranges, invalid };
}

/** Unique IPv4 addresses covered, counting overlapping ranges once. */
export function uniqueIPv4Addresses(ranges) {
  return aggregate(ranges.filter((r) => r.ip_version === 4).map((r) => r.cidr))
    .reduce((sum, c) => sum + 2 ** (32 - Number(c.split('/')[1])), 0);
}

/** Reject a feed that suddenly lost most of its ranges (usually a broken or partial response). */
export function checkShrink(previousCount, newCount, allow = process.env.ALLOW_SHRINK === '1') {
  if (allow || !previousCount) return;
  if (newCount < previousCount * MIN_RATIO) {
    throw new Error(`ranges dropped from ${previousCount} to ${newCount}; looks broken (set ALLOW_SHRINK=1 to accept)`);
  }
}

/** Ranges added and removed between two versions of a provider. */
export function diffRanges(previous = [], next = []) {
  const before = new Set(previous.map((r) => r.cidr));
  const after = new Set(next.map((r) => r.cidr));
  return {
    added: next.map((r) => r.cidr).filter((c) => !before.has(c)),
    removed: previous.map((r) => r.cidr).filter((c) => !after.has(c)),
  };
}

const stats = (ranges) => ({
  ipv4: new Set(ranges.filter((r) => r.ip_version === 4).map((r) => r.cidr)).size,
  ipv6: new Set(ranges.filter((r) => r.ip_version === 6).map((r) => r.cidr)).size,
  ipv4_addresses: uniqueIPv4Addresses(ranges),
});

function topValues(ranges, key, limit = 10) {
  const counts = new Map();
  for (const r of ranges) for (const v of r[key]) counts.set(v, (counts.get(v) || 0) + 1);
  const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  return { total: sorted.length, top: sorted.slice(0, limit) };
}

async function writeFiles(dir, base, meta, ranges, { withProvider = false } = {}) {
  const list = (version) => [...new Set(ranges.filter((r) => !version || r.ip_version === version).map((r) => r.cidr))];
  await write(join(dir, `${base}.txt`), txt(list()));
  await write(join(dir, `${base}-ipv4.txt`), txt(list(4)));
  await write(join(dir, `${base}-ipv6.txt`), txt(list(6)));
  await write(join(dir, `${base}-merged.txt`), txt([...aggregate(list(4)), ...aggregate(list(6))]));
  await write(join(dir, `${base}.json`), jsonWithRangesPerLine(meta, ranges));
  const header = withProvider ? 'cidr,ip_version,provider,services,regions' : 'cidr,ip_version,services,regions';
  const lines = ranges.map((r) => [
    r.cidr, r.ip_version, ...(withProvider ? [r.provider] : []), r.services.join(';'), r.regions.join(';'),
  ].map((v) => csvCell(String(v))).join(','));
  await write(join(dir, `${base}.csv`), `${header}\n${lines.join('\n')}${lines.length ? '\n' : ''}`);
}

const fileList = (base) => [
  [`${base}.txt`, 'Every range, IPv4 and IPv6, one CIDR per line'],
  [`${base}-ipv4.txt`, 'IPv4 only'],
  [`${base}-ipv6.txt`, 'IPv6 only'],
  [`${base}-merged.txt`, 'Fewest CIDRs covering the same addresses: best for firewalls'],
  [`${base}.json`, 'Every range with IP version, services and regions'],
  [`${base}.csv`, 'The same as CSV'],
];

// ---------------------------------------------------------------- changelog

function recordChange(changelog, provider, { added, removed }) {
  if (!added.length && !removed.length) return;
  let entry = changelog.find((e) => e.date === today && e.provider === provider);
  if (!entry) {
    entry = { date: today, provider, added: 0, removed: 0, added_cidrs: [], removed_cidrs: [] };
    changelog.unshift(entry);
  }
  entry.added += added.length;
  entry.removed += removed.length;
  entry.added_cidrs = [...entry.added_cidrs, ...added].slice(0, CHANGELOG_CIDRS);
  entry.removed_cidrs = [...entry.removed_cidrs, ...removed].slice(0, CHANGELOG_CIDRS);
}

function changelogMarkdown(changelog, names) {
  const dates = [...new Set(changelog.map((e) => e.date))].slice(0, 60);
  const lines = [
    '<!-- Generated by scripts/update.mjs. Do not edit by hand. -->',
    '# Changelog',
    '',
    'Ranges added (+) and removed (−) per provider, newest first. The last 60 days with changes are shown;',
    'the full history with example CIDRs is in [`changelog.json`](changelog.json).',
    '',
  ];
  for (const date of dates) {
    lines.push(`## ${date}`, '', '| Provider | Added | Removed |', '|---|---:|---:|');
    for (const e of changelog.filter((x) => x.date === date)) {
      lines.push(`| [${names[e.provider] || e.provider}](providers/${e.provider}/README.md) | +${num(e.added)} | −${num(e.removed)} |`);
    }
    lines.push('');
  }
  if (!dates.length) lines.push('_No changes recorded yet._', '');
  return lines.join('\n');
}

// ---------------------------------------------------------------- provider README

function providerReadme(p, meta, ranges, changes) {
  const id = p.id;
  const path = `providers/${id}`;
  const services = topValues(ranges, 'services');
  const regions = topValues(ranges, 'regions');
  const sample = ranges.slice(0, 10);
  const hasServices = services.total > 0;
  const hasRegions = regions.total > 0;

  const lines = [
    `<!-- Generated by scripts/update.mjs. Do not edit by hand. -->`,
    `# ${p.name} IP ranges`,
    '',
    `${p.description}`,
    '',
    `[← All providers](../../README.md#-providers) · [${categories[p.category]}](../../categories/${p.category}/) · [Changelog](../../CHANGELOG.md)`,
    '',
    '## At a glance',
    '',
    '| | |',
    '|---|---|',
    `| **Provider** | [${p.name}](${p.website}) |`,
    `| **Category** | ${categories[p.category]} |`,
    `| **IPv4 ranges** | ${num(meta.counts.ipv4)} |`,
    `| **IPv6 ranges** | ${num(meta.counts.ipv6)} |`,
    `| **IPv4 addresses** | ${num(meta.counts.ipv4_addresses)} (overlaps counted once) |`,
    ...(hasServices ? [`| **Services** | ${num(services.total)} |`] : []),
    ...(hasRegions ? [`| **Regions** | ${num(regions.total)} |`] : []),
    `| **Last checked** | ${meta.last_checked} |`,
    `| **Last changed** | ${meta.last_changed} |`,
    `| **Official source** | ${p.source} |`,
    `| **Provider docs** | ${p.docs} |`,
    '',
    '## Download',
    '',
    '| File | Contents | Links |',
    '|---|---|---|',
    ...fileList(id).map(([f, desc]) => `| [\`${f}\`](${f}) | ${desc} | [raw](${RAW}/${path}/${f}) · [CDN](${CDN}/${path}/${f}) |`),
    '',
    'These links always point to the latest data.',
    '',
    '```bash',
    `curl -s ${RAW}/${path}/${id}-ipv4.txt`,
    '```',
    '',
    '## Recent changes',
    '',
  ];
  if (changes.length) {
    lines.push('| Date | Added | Removed |', '|---|---:|---:|',
      ...changes.slice(0, 10).map((c) => `| ${c.date} | +${num(c.added)} | −${num(c.removed)} |`), '');
  } else {
    lines.push('No changes recorded yet.', '');
  }

  if (hasServices) {
    lines.push('## Top services', '', '| Service | Ranges |', '|---|---:|',
      ...services.top.map(([v, c]) => `| \`${v}\` | ${num(c)} |`), '');
    if (services.total > services.top.length) lines.push(`…and ${num(services.total - services.top.length)} more in [\`${id}.json\`](${id}.json).`, '');
  }
  if (hasRegions) {
    lines.push('## Top regions', '', '| Region | Ranges |', '|---|---:|',
      ...regions.top.map(([v, c]) => `| \`${v}\` | ${num(c)} |`), '');
    if (regions.total > regions.top.length) lines.push(`…and ${num(regions.total - regions.top.length)} more in [\`${id}.json\`](${id}.json).`, '');
  }

  lines.push(
    '## Sample',
    '',
    `The first ${sample.length} of ${num(ranges.length)} ranges:`,
    '',
    `| CIDR | IP |${hasServices ? ' Services |' : ''}${hasRegions ? ' Regions |' : ''}`,
    `|---|---|${hasServices ? '---|' : ''}${hasRegions ? '---|' : ''}`,
    ...sample.map((r) => `| \`${r.cidr}\` | v${r.ip_version} |${hasServices ? ` ${r.services.join(', ')} |` : ''}${hasRegions ? ` ${r.regions.join(', ')} |` : ''}`),
    '',
    '## Use it',
    '',
    '**nginx: allow only this provider**',
    '',
    '```bash',
    `curl -s ${RAW}/${path}/${id}-merged.txt | sed 's/.*/allow &;/' > /etc/nginx/${id}-allow.conf`,
    '```',
    '',
    '```nginx',
    `include /etc/nginx/${id}-allow.conf;`,
    'deny all;',
    '```',
    '',
    '**ipset + iptables: block this provider**',
    '',
    '```bash',
    `ipset create ${id}-v4 hash:net -exist`,
    `curl -s ${RAW}/${path}/${id}-ipv4.txt | sed 's/^/add ${id}-v4 /' | ipset restore -exist`,
    `iptables -I INPUT -m set --match-set ${id}-v4 src -j DROP`,
    '```',
    '',
    '**ufw: allow this provider on port 443**',
    '',
    '```bash',
    `curl -s ${RAW}/${path}/${id}-merged.txt | while read -r net; do ufw allow from "$net" to any port 443 proto tcp; done`,
    '```',
    '',
  );
  if (hasServices || hasRegions) {
    const key = hasServices ? 'services' : 'regions';
    const values = (hasServices ? services : regions).top.map(([v]) => v);
    const example = values.find((v) => v !== 'AMAZON') || values[0];
    lines.push(
      `**jq: only one ${key === 'services' ? 'service' : 'region'}**`,
      '',
      '```bash',
      `curl -s ${RAW}/${path}/${id}.json | jq -r '.ranges[] | select(.${key} | index("${example}")) | .cidr'`,
      '```',
      '',
    );
  }
  lines.push(
    '---',
    '',
    `Data comes only from the provider's official feed and is checked daily. Providers can change their ranges at any time. This project is not affiliated with ${p.name}.`,
    '',
  );
  return lines.join('\n');
}

// ---------------------------------------------------------------- README tables

function readmeBlock(index, byCategory, allMeta) {
  const out = [
    '<!-- Generated by scripts/update.mjs. Do not edit by hand. -->',
    `**${index.length} providers** · **${num(allMeta.counts.ipv4)}** IPv4 and **${num(allMeta.counts.ipv6)}** IPv6 ranges · `
      + `**${num(allMeta.counts.ipv4_addresses)}** IPv4 addresses`,
    '',
    `🕒 Last checked **${index.map((m) => m.last_checked).sort().at(-1)}** · last change **${allMeta.last_changed}** · checked every day`,
    '',
  ];
  for (const [cat, label] of Object.entries(categories)) {
    const list = index.filter((m) => m.category === cat);
    if (!list.length) continue;
    out.push(`### ${label}`, '', '| Provider | IPv4 | IPv6 | Download | Source | Checked | Changed |', '|---|---:|---:|---|---|---|---|');
    for (const m of list) {
      const d = `providers/${m.provider}`;
      const stale = m.last_checked < today ? ' ⚠️' : '';
      out.push(`| **[${m.name}](${d}/README.md)** | ${num(m.counts.ipv4)} | ${num(m.counts.ipv6)} | `
        + `[txt](${d}/${m.provider}.txt) · [merged](${d}/${m.provider}-merged.txt) · [json](${d}/${m.provider}.json) · [csv](${d}/${m.provider}.csv) | `
        + `[feed](${m.source}) | ${m.last_checked}${stale} | ${m.last_changed} |`);
    }
    out.push('');
  }
  out.push('### Combined', '', '| Set | Providers | IPv4 | IPv6 | Download |', '|---|---:|---:|---:|---|');
  for (const { cat, label, meta } of byCategory) {
    const d = `categories/${cat}`;
    out.push(`| **${label}** | ${meta.providers.length} | ${num(meta.counts.ipv4)} | ${num(meta.counts.ipv6)} | `
      + `[txt](${d}/${cat}.txt) · [merged](${d}/${cat}-merged.txt) · [json](${d}/${cat}.json) · [csv](${d}/${cat}.csv) |`);
  }
  out.push(`| **All providers** | ${allMeta.providers.length} | ${num(allMeta.counts.ipv4)} | ${num(allMeta.counts.ipv6)} | `
    + '[txt](all/all.txt) · [merged](all/all-merged.txt) · [json](all/all.json) · [csv](all/all.csv) |');
  return out.join('\n');
}

// ---------------------------------------------------------------- main

async function main() {
  const selected = only ? providers.filter((p) => only.includes(p.id)) : providers;
  if (!selected.length) throw new Error(`No providers match --only ${only}`);

  const changelog = (await readJson(join(ROOT, 'changelog.json'))) || [];
  // last_checked lives only in providers.json and the READMEs, so data files change only when ranges change.
  const previousIndex = (await readJson(join(ROOT, 'providers.json'))) || [];
  const lastChecked = Object.fromEntries(previousIndex.map((m) => [m.provider, m.last_checked]));
  const results = [];
  let failures = 0;

  for (const p of selected) {
    const dir = join(PROVIDERS_DIR, p.id);
    const previous = await readJson(join(dir, `${p.id}.json`));
    try {
      const rows = await p.fetch();
      const { ranges, invalid } = buildRanges(rows);
      if (!ranges.length) throw new Error('feed returned no valid ranges');
      checkShrink(previous?.ranges?.length, ranges.length);
      const changed = !previous || JSON.stringify(previous.ranges) !== JSON.stringify(ranges);
      if (previous && changed) recordChange(changelog, p.id, diffRanges(previous.ranges, ranges));
      const meta = {
        provider: p.id,
        name: p.name,
        category: p.category,
        website: p.website,
        source: p.source,
        docs: p.docs,
        last_changed: changed ? today : previous.last_changed,
        counts: stats(ranges),
      };
      await writeFiles(dir, p.id, meta, ranges);
      lastChecked[p.id] = today;
      results.push({ p, meta, ranges });
      console.log(`✔ ${p.id.padEnd(14)} ${String(ranges.length).padStart(7)} ranges${invalid ? `  (${invalid} invalid skipped)` : ''}${changed ? '  changed' : ''}`);
    } catch (err) {
      failures++;
      console.error(`✘ ${p.id.padEnd(14)} ${err.message}${previous ? '  (keeping previous data)' : ''}`);
      if (previous) {
        const { ranges, ...meta } = previous;
        results.push({ p, meta, ranges });
      }
    }
  }

  if (failures === selected.length) throw new Error('Every provider failed; nothing was updated.');

  // When running a subset, merge in providers that already have data so combined sets stay complete.
  if (only) {
    for (const p of providers) {
      if (only.includes(p.id)) continue;
      const existing = await readJson(join(PROVIDERS_DIR, p.id, `${p.id}.json`));
      if (existing) {
        const { ranges, ...meta } = existing;
        results.push({ p, meta, ranges });
      }
    }
  }
  const order = providers.map((p) => p.id);
  results.sort((a, b) => order.indexOf(a.meta.provider) - order.indexOf(b.meta.provider));

  // Provider pages (written after the changelog is updated)
  for (const { p, meta, ranges } of results) {
    const changes = changelog.filter((e) => e.provider === p.id);
    const checked = lastChecked[p.id] || meta.last_changed;
    await write(join(PROVIDERS_DIR, p.id, 'README.md'), providerReadme(p, { ...meta, last_checked: checked }, ranges, changes));
  }

  // Combined sets: one per category, and all
  const combine = (list) => {
    const rows = list.flatMap(({ meta, ranges }) => ranges.map((r) => ({
      cidr: r.cidr, ip_version: r.ip_version, provider: meta.provider, services: r.services, regions: r.regions,
    })));
    rows.sort((a, b) => compareParsed(parseCidr(a.cidr), parseCidr(b.cidr)) || a.provider.localeCompare(b.provider));
    return rows;
  };
  const writeCombined = async (dir, base, list, extra = {}) => {
    const rows = combine(list);
    const meta = {
      ...extra,
      providers: list.map((r) => r.meta.provider),
      last_changed: list.map((r) => r.meta.last_changed).sort().at(-1),
      counts: stats(rows),
    };
    await writeFiles(dir, base, meta, rows, { withProvider: true });
    return meta;
  };

  const byCategory = [];
  for (const [cat, label] of Object.entries(categories)) {
    const list = results.filter((r) => r.meta.category === cat);
    if (!list.length) continue;
    const meta = await writeCombined(join(ROOT, 'categories', cat), cat, list, { category: cat, name: label });
    byCategory.push({ cat, label, meta });
  }
  const allMeta = await writeCombined(join(ROOT, 'all'), 'all', results, { name: 'All providers' });

  // Index, changelog
  const index = results.map(({ meta }) => ({ ...meta, last_checked: lastChecked[meta.provider] || meta.last_changed }));
  await write(join(ROOT, 'providers.json'), `${JSON.stringify(index, null, 2)}\n`);
  const trimmed = changelog.slice(0, CHANGELOG_KEEP);
  await write(join(ROOT, 'changelog.json'), `${JSON.stringify(trimmed, null, 2)}\n`);
  const names = Object.fromEntries(providers.map((p) => [p.id, p.name]));
  await write(join(ROOT, 'CHANGELOG.md'), changelogMarkdown(trimmed, names));

  // README
  const readmePath = join(ROOT, 'README.md');
  const readme = await readFile(readmePath, 'utf8');
  const updated = readme.replace(
    /<!-- PROVIDERS:START -->[\s\S]*?<!-- PROVIDERS:END -->/,
    `<!-- PROVIDERS:START -->\n${readmeBlock(index, byCategory, allMeta)}\n<!-- PROVIDERS:END -->`,
  );
  if (updated !== readme) await writeFile(readmePath, updated);

  console.log(`\n${index.length} providers · ${num(allMeta.counts.ipv4 + allMeta.counts.ipv6)} unique ranges · `
    + `${num(allMeta.counts.ipv4_addresses)} IPv4 addresses · ${failures} failed`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((err) => { console.error(err.message); process.exit(1); });
}
