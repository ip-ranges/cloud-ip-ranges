#!/usr/bin/env node
// Fetch every provider's official feed and write the same set of files for each:
//   data/<provider>/ipv4.txt  ipv6.txt  all.txt  ranges.json  ranges.csv
//   data/all/...              (every provider combined)
//   data/providers.json       (index)
// and refresh the provider table in README.md.
//
// Usage: node scripts/update.mjs [--only aws,cloudflare]
// No dependencies. Node.js 18 or newer.

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { providers } from './providers.mjs';
import { compareParsed, parseCidr } from './cidr.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DATA = join(ROOT, 'data');
const REPO = 'ip-ranges/cloud-ip-ranges';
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

const csvCell = (v) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);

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

const countOf = (ranges) => ({
  ipv4: ranges.filter((r) => r.ip_version === 4).length,
  ipv6: ranges.filter((r) => r.ip_version === 6).length,
});

const cidrList = (ranges, version) => ranges
  .filter((r) => !version || r.ip_version === version)
  .map((r) => r.cidr);

const txt = (list) => (list.length ? `${list.join('\n')}\n` : '');

async function writeSet(dir, meta, ranges, { withProvider = false } = {}) {
  await write(join(dir, 'ipv4.txt'), txt(cidrList(ranges, 4)));
  await write(join(dir, 'ipv6.txt'), txt(cidrList(ranges, 6)));
  await write(join(dir, 'all.txt'), txt(cidrList(ranges)));
  await write(join(dir, 'ranges.json'), jsonWithRangesPerLine(meta, ranges));
  const header = withProvider ? 'cidr,ip_version,provider,services,regions' : 'cidr,ip_version,services,regions';
  const lines = ranges.map((r) => [
    r.cidr,
    r.ip_version,
    ...(withProvider ? [r.provider] : []),
    r.services.join(';'),
    r.regions.join(';'),
  ].map((v) => csvCell(String(v))).join(','));
  await write(join(dir, 'ranges.csv'), `${header}\n${lines.join('\n')}${lines.length ? '\n' : ''}`);
}

// ---------------------------------------------------------------- main

async function main() {
  const selected = only ? providers.filter((p) => only.includes(p.id)) : providers;
  if (!selected.length) throw new Error(`No providers match --only ${only}`);

  const results = [];
  let failures = 0;

  for (const p of selected) {
    const dir = join(DATA, p.id);
    const previous = await readJson(join(dir, 'ranges.json'));
    try {
      const rows = await p.fetch();
      const { ranges, invalid } = buildRanges(rows);
      if (!ranges.length) throw new Error('feed returned no valid ranges');
      const changed = !previous || JSON.stringify(previous.ranges) !== JSON.stringify(ranges);
      const meta = {
        provider: p.id,
        name: p.name,
        category: p.category,
        source: p.source,
        docs: p.docs,
        last_changed: changed ? today : previous.last_changed,
        counts: countOf(ranges),
      };
      await writeSet(dir, meta, ranges);
      results.push({ meta, ranges });
      console.log(`✔ ${p.id.padEnd(14)} ${String(ranges.length).padStart(7)} ranges${invalid ? `  (${invalid} invalid skipped)` : ''}${changed ? '  changed' : ''}`);
    } catch (err) {
      failures++;
      console.error(`✘ ${p.id.padEnd(14)} ${err.message}${previous ? '  (keeping previous data)' : ''}`);
      if (previous) results.push({ meta: { ...previous, ranges: undefined }, ranges: previous.ranges });
    }
  }

  if (failures === selected.length) throw new Error('Every provider failed; nothing was updated.');

  // When running a subset, merge in providers that already have data so `all` stays complete.
  if (only) {
    for (const p of providers) {
      if (only.includes(p.id)) continue;
      const existing = await readJson(join(DATA, p.id, 'ranges.json'));
      if (existing) results.push({ meta: { ...existing, ranges: undefined }, ranges: existing.ranges });
    }
  }
  results.sort((a, b) => a.meta.provider.localeCompare(b.meta.provider));

  // Combined dataset
  const combined = results.flatMap(({ meta, ranges }) => ranges.map((r) => ({
    cidr: r.cidr, ip_version: r.ip_version, provider: meta.provider, services: r.services, regions: r.regions,
  })));
  combined.sort((a, b) => compareParsed(parseCidr(a.cidr), parseCidr(b.cidr)) || a.provider.localeCompare(b.provider));
  const unique = (version) => [...new Set(combined.filter((r) => !version || r.ip_version === version).map((r) => r.cidr))];
  const allDir = join(DATA, 'all');
  const lastChanged = results.map((r) => r.meta.last_changed).sort().at(-1);
  await write(join(allDir, 'ipv4.txt'), txt(unique(4)));
  await write(join(allDir, 'ipv6.txt'), txt(unique(6)));
  await write(join(allDir, 'all.txt'), txt(unique()));
  await write(join(allDir, 'ranges.json'), jsonWithRangesPerLine(
    { provider: 'all', providers: results.map((r) => r.meta.provider), last_changed: lastChanged, counts: countOf(combined) },
    combined,
  ));
  const csvLines = combined.map((r) => [r.cidr, r.ip_version, r.provider, r.services.join(';'), r.regions.join(';')]
    .map((v) => csvCell(String(v))).join(','));
  await write(join(allDir, 'ranges.csv'), `cidr,ip_version,provider,services,regions\n${csvLines.join('\n')}\n`);

  // Index
  const index = results.map(({ meta }) => meta);
  await write(join(DATA, 'providers.json'), `${JSON.stringify(index, null, 2)}\n`);

  // README table
  const readmePath = join(ROOT, 'README.md');
  const readme = await readFile(readmePath, 'utf8');
  const raw = `https://raw.githubusercontent.com/${REPO}/main/data`;
  const rows = index.map((m) => `| **${m.name}** | ${m.category} | ${m.counts.ipv4.toLocaleString('en-US')} | ${m.counts.ipv6.toLocaleString('en-US')} | `
    + `[ipv4](${raw}/${m.provider}/ipv4.txt) · [ipv6](${raw}/${m.provider}/ipv6.txt) · [json](${raw}/${m.provider}/ranges.json) · [csv](${raw}/${m.provider}/ranges.csv) | `
    + `[official feed](${m.source}) | ${m.last_changed} |`);
  const table = [
    '| Provider | Type | IPv4 | IPv6 | Download | Source | Last changed |',
    '|---|---|---:|---:|---|---|---|',
    ...rows,
    `| **All providers** | combined | ${unique(4).length.toLocaleString('en-US')} | ${unique(6).length.toLocaleString('en-US')} | `
      + `[ipv4](${raw}/all/ipv4.txt) · [ipv6](${raw}/all/ipv6.txt) · [json](${raw}/all/ranges.json) · [csv](${raw}/all/ranges.csv) | | ${lastChanged} |`,
  ].join('\n');
  const updated = readme.replace(
    /<!-- PROVIDERS:START -->[\s\S]*?<!-- PROVIDERS:END -->/,
    `<!-- PROVIDERS:START -->\n<!-- Generated by scripts/update.mjs. Do not edit by hand. -->\n${table}\n<!-- PROVIDERS:END -->`,
  );
  if (updated !== readme) await writeFile(readmePath, updated);

  console.log(`\n${index.length} providers · ${unique().length} unique ranges · ${failures} failed`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((err) => { console.error(err.message); process.exit(1); });
}
