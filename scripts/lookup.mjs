#!/usr/bin/env node
// Find which cloud provider an IP address belongs to.
//
//   node scripts/lookup.mjs 52.95.110.1 2606:4700::1
//   node scripts/lookup.mjs --json 104.16.0.1
//   cat ips.txt | node scripts/lookup.mjs
//
// Reads data/all/ranges.json. No dependencies.

import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { contains, parseCidr, parseIp } from './cidr.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

export async function loadRanges(path = join(ROOT, 'data', 'all', 'ranges.json')) {
  const data = JSON.parse(await readFile(path, 'utf8'));
  return data.ranges.map((r) => ({ ...r, parsed: parseCidr(r.cidr) }));
}

/** All matching ranges for an IP, most specific (longest prefix) first. */
export function lookup(ranges, ip) {
  const parsedIp = parseIp(ip);
  if (!parsedIp) return null;
  return ranges
    .filter((r) => contains(r.parsed, parsedIp))
    .sort((a, b) => b.parsed.prefix - a.parsed.prefix)
    .map(({ parsed, ...rest }) => rest);
}

async function main() {
  const args = process.argv.slice(2);
  const asJson = args.includes('--json');
  let ips = args.filter((a) => !a.startsWith('--'));
  if (!ips.length && !process.stdin.isTTY) {
    let input = '';
    for await (const chunk of process.stdin) input += chunk;
    ips = input.split(/\s+/).filter(Boolean);
  }
  if (!ips.length) {
    console.error('Usage: node scripts/lookup.mjs <ip> [ip...]   (or pipe IPs on stdin)');
    process.exit(2);
  }

  const ranges = await loadRanges();
  const results = ips.map((ip) => ({ ip, matches: lookup(ranges, ip) }));

  if (asJson) {
    console.log(JSON.stringify(results, null, 2));
    return;
  }
  for (const { ip, matches } of results) {
    if (matches === null) { console.log(`${ip}  invalid IP address`); continue; }
    if (!matches.length) { console.log(`${ip}  not in any listed cloud provider`); continue; }
    const best = matches[0];
    const extra = [best.services.join(', '), best.regions.join(', ')].filter(Boolean).join(' · ');
    console.log(`${ip}  ${best.provider}  ${best.cidr}${extra ? `  (${extra})` : ''}`);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((err) => { console.error(err.message); process.exit(1); });
}
