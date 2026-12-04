#!/usr/bin/env node
// Fetch every provider's official feed and write, for each provider:
//   providers/<id>/README.md        details, stats, downloads and examples
//   providers/<id>/<id>.txt         every CIDR (IPv4 + IPv6), one per line
//   providers/<id>/<id>-ipv4.txt    IPv4 only
//   providers/<id>/<id>-ipv6.txt    IPv6 only
//   providers/<id>/<id>.json        every range with services and regions
//   providers/<id>/<id>.csv         the same as CSV
// plus all/ (every provider combined, same files), providers.json (index),
// and the provider table in README.md.
//
// Usage: node scripts/update.mjs [--only aws,cloudflare]
// No dependencies. Node.js 18 or newer.

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { providers } from './providers.mjs';
import { compareParsed, parseCidr } from './cidr.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PROVIDERS_DIR = join(ROOT, 'providers');
const ALL_DIR = join(ROOT, 'all');
const REPO = 'ip-ranges/cloud-ip-ranges';
const RAW = `https://raw.githubusercontent.com/${REPO}/main`;
const CDN = `https://cdn.jsdelivr.net/gh/${REPO}@main`;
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
  const spans = ranges
    .filter((r) => r.ip_version === 4)
    .map((r) => parseCidr(r.cidr))
    .sort((a, b) => (a.start < b.start ? -1 : a.start > b.start ? 1 : 0));
  let total = 0n;
  let curStart = null;
  let curEnd = null;
  for (const { start, end } of spans) {
    if (curEnd === null || start > curEnd + 1n) {
      if (curEnd !== null) total += curEnd - curStart + 1n;
      curStart = start;
      curEnd = end;
    } else if (end > curEnd) {
      curEnd = end;
    }
  }
  if (curEnd !== null) total += curEnd - curStart + 1n;
  return Number(total);
}

const stats = (ranges) => ({
  ipv4: ranges.filter((r) => r.ip_version === 4).length,
  ipv6: ranges.filter((r) => r.ip_version === 6).length,
  ipv4_addresses: uniqueIPv4Addresses(ranges),
});

function topValues(ranges, key, limit = 10) {
  const counts = new Map();
  for (const r of ranges) for (const v of r[key]) counts.set(v, (counts.get(v) || 0) + 1);
  const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  return { total: sorted.length, top: sorted.slice(0, limit) };
}

async function writeFiles(dir, base, meta, ranges, { withProvider = false } = {}) {
  const list = (version) => ranges.filter((r) => !version || r.ip_version === version).map((r) => r.cidr);
  const uniq = (arr) => [...new Set(arr)];
  await write(join(dir, `${base}.txt`), txt(uniq(list())));
  await write(join(dir, `${base}-ipv4.txt`), txt(uniq(list(4))));
  await write(join(dir, `${base}-ipv6.txt`), txt(uniq(list(6))));
  await write(join(dir, `${base}.json`), jsonWithRangesPerLine(meta, ranges));
  const header = withProvider ? 'cidr,ip_version,provider,services,regions' : 'cidr,ip_version,services,regions';
  const lines = ranges.map((r) => [
    r.cidr, r.ip_version, ...(withProvider ? [r.provider] : []), r.services.join(';'), r.regions.join(';'),
  ].map((v) => csvCell(String(v))).join(','));
  await write(join(dir, `${base}.csv`), `${header}\n${lines.join('\n')}${lines.length ? '\n' : ''}`);
}

// ---------------------------------------------------------------- provider README

function providerReadme(p, meta, ranges) {
  const id = p.id;
  const path = `providers/${id}`;
  const services = topValues(ranges, 'services');
  const regions = topValues(ranges, 'regions');
  const sample = ranges.slice(0, 10);
  const hasServices = services.total > 0;
  const hasRegions = regions.total > 0;
  const files = [
    [`${id}.txt`, 'Every range, IPv4 and IPv6, one CIDR per line'],
    [`${id}-ipv4.txt`, 'IPv4 only'],
    [`${id}-ipv6.txt`, 'IPv6 only'],
    [`${id}.json`, 'Every range with IP version, services and regions'],
    [`${id}.csv`, 'The same as CSV'],
  ];

  const lines = [
    `<!-- Generated by scripts/update.mjs. Do not edit by hand. -->`,
    `# ${p.name} IP ranges`,
    '',
    `${p.description}`,
    '',
    `[← All providers](../../README.md#-providers)`,
    '',
    '## At a glance',
    '',
    '| | |',
    '|---|---|',
    `| **Provider** | [${p.name}](${p.website}) |`,
    `| **Type** | ${p.category} |`,
    `| **IPv4 ranges** | ${num(meta.counts.ipv4)} |`,
    `| **IPv6 ranges** | ${num(meta.counts.ipv6)} |`,
    `| **IPv4 addresses** | ${num(meta.counts.ipv4_addresses)} (overlaps counted once) |`,
    ...(hasServices ? [`| **Services** | ${num(services.total)} |`] : []),
    ...(hasRegions ? [`| **Regions** | ${num(regions.total)} |`] : []),
    `| **Last changed** | ${meta.last_changed} |`,
    `| **Official source** | ${p.source} |`,
    `| **Provider docs** | ${p.docs} |`,
    '',
    '## Download',
    '',
    '| File | Contents | Links |',
    '|---|---|---|',
    ...files.map(([f, desc]) => `| [\`${f}\`](${f}) | ${desc} | [raw](${RAW}/${path}/${f}) · [CDN](${CDN}/${path}/${f}) |`),
    '',
    'These links always point to the latest data.',
    '',
    '```bash',
    `curl -s ${RAW}/${path}/${id}-ipv4.txt`,
    '```',
    '',
  ];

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
    `curl -s ${RAW}/${path}/${id}.txt | sed 's/.*/allow &;/' > /etc/nginx/${id}-allow.conf`,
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
    `curl -s ${RAW}/${path}/${id}.txt | while read -r net; do ufw allow from "$net" to any port 443 proto tcp; done`,
    '```',
    '',
  );
  if (hasServices || hasRegions) {
    const [key, example] = hasServices ? ['services', services.top[0][0]] : ['regions', regions.top[0][0]];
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

// ---------------------------------------------------------------- main

async function main() {
  const selected = only ? providers.filter((p) => only.includes(p.id)) : providers;
  if (!selected.length) throw new Error(`No providers match --only ${only}`);

  const results = [];
  let failures = 0;

  for (const p of selected) {
    const dir = join(PROVIDERS_DIR, p.id);
    const previous = await readJson(join(dir, `${p.id}.json`));
    try {
      const rows = await p.fetch();
      const { ranges, invalid } = buildRanges(rows);
      if (!ranges.length) throw new Error('feed returned no valid ranges');
      const changed = !previous || JSON.stringify(previous.ranges) !== JSON.stringify(ranges);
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
      await write(join(dir, 'README.md'), providerReadme(p, meta, ranges));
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

  // When running a subset, merge in providers that already have data so `all` stays complete.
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
  // Keep the order defined in providers.mjs
  const order = providers.map((p) => p.id);
  results.sort((a, b) => order.indexOf(a.meta.provider) - order.indexOf(b.meta.provider));

  // Combined dataset
  const combined = results.flatMap(({ meta, ranges }) => ranges.map((r) => ({
    cidr: r.cidr, ip_version: r.ip_version, provider: meta.provider, services: r.services, regions: r.regions,
  })));
  combined.sort((a, b) => compareParsed(parseCidr(a.cidr), parseCidr(b.cidr)) || a.provider.localeCompare(b.provider));
  const lastChanged = results.map((r) => r.meta.last_changed).sort().at(-1);
  const allCounts = stats(combined);
  const uniqueCount = (v) => new Set(combined.filter((r) => r.ip_version === v).map((r) => r.cidr)).size;
  await writeFiles(ALL_DIR, 'all', {
    provider: 'all', providers: results.map((r) => r.meta.provider), last_changed: lastChanged, counts: allCounts,
  }, combined, { withProvider: true });

  // Index
  const index = results.map(({ meta }) => meta);
  await write(join(ROOT, 'providers.json'), `${JSON.stringify(index, null, 2)}\n`);

  // README table
  const readmePath = join(ROOT, 'README.md');
  const readme = await readFile(readmePath, 'utf8');
  const link = (dir, f) => `[${f.split('.').pop()}](${dir}/${f})`;
  const rows = index.map((m) => {
    const dir = `providers/${m.provider}`;
    return `| **[${m.name}](${dir}/README.md)** | ${m.category} | ${num(m.counts.ipv4)} | ${num(m.counts.ipv6)} | `
      + `[txt](${dir}/${m.provider}.txt) · [ipv4](${dir}/${m.provider}-ipv4.txt) · [ipv6](${dir}/${m.provider}-ipv6.txt) · ${link(dir, `${m.provider}.json`)} · ${link(dir, `${m.provider}.csv`)} | `
      + `[feed](${m.source}) | ${m.last_changed} |`;
  });
  const table = [
    '| Provider | Type | IPv4 | IPv6 | Files | Source | Last changed |',
    '|---|---|---:|---:|---|---|---|',
    ...rows,
    `| **All providers** | combined | ${num(uniqueCount(4))} | ${num(uniqueCount(6))} | `
      + '[txt](all/all.txt) · [ipv4](all/all-ipv4.txt) · [ipv6](all/all-ipv6.txt) · [json](all/all.json) · [csv](all/all.csv) | | '
      + `${lastChanged} |`,
  ].join('\n');
  const updated = readme.replace(
    /<!-- PROVIDERS:START -->[\s\S]*?<!-- PROVIDERS:END -->/,
    `<!-- PROVIDERS:START -->\n<!-- Generated by scripts/update.mjs. Do not edit by hand. -->\n${table}\n<!-- PROVIDERS:END -->`,
  );
  if (updated !== readme) await writeFile(readmePath, updated);

  console.log(`\n${index.length} providers · ${num(combined.length)} ranges · ${num(allCounts.ipv4_addresses)} IPv4 addresses · ${failures} failed`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((err) => { console.error(err.message); process.exit(1); });
}
