// Small, dependency-free helpers for parsing, normalizing, sorting and matching CIDRs.
import { isIP } from 'node:net';

export function ipv4ToBigInt(ip) {
  return ip.split('.').reduce((acc, part) => (acc << 8n) | BigInt(Number(part)), 0n);
}

export function ipv6ToBigInt(ip) {
  let s = ip.toLowerCase();
  // Embedded IPv4, e.g. ::ffff:192.0.2.1
  if (s.includes('.')) {
    const i = s.lastIndexOf(':');
    const v4 = ipv4ToBigInt(s.slice(i + 1));
    s = `${s.slice(0, i + 1)}${((v4 >> 16n) & 0xffffn).toString(16)}:${(v4 & 0xffffn).toString(16)}`;
  }
  const [head, tail] = s.split('::');
  const h = head ? head.split(':') : [];
  let groups = h;
  if (tail !== undefined) {
    const t = tail ? tail.split(':') : [];
    groups = [...h, ...Array(8 - h.length - t.length).fill('0'), ...t];
  }
  return groups.reduce((acc, g) => (acc << 16n) | BigInt(parseInt(g || '0', 16)), 0n);
}

export function bigIntToIPv4(n) {
  return [24n, 16n, 8n, 0n].map((shift) => ((n >> shift) & 0xffn).toString()).join('.');
}

// RFC 5952 canonical form: lowercase, no leading zeros, longest zero run compressed.
export function bigIntToIPv6(n) {
  const groups = [];
  for (let i = 7; i >= 0; i--) groups.push(Number((n >> BigInt(i * 16)) & 0xffffn));
  let bestStart = -1;
  let bestLen = 0;
  for (let i = 0; i < 8; ) {
    if (groups[i] !== 0) { i++; continue; }
    let j = i;
    while (j < 8 && groups[j] === 0) j++;
    if (j - i > bestLen && j - i >= 2) { bestStart = i; bestLen = j - i; }
    i = j;
  }
  const hex = groups.map((g) => g.toString(16));
  if (bestStart === -1) return hex.join(':');
  const left = hex.slice(0, bestStart).join(':');
  const right = hex.slice(bestStart + bestLen).join(':');
  return `${left}::${right}`;
}

/**
 * Parse and normalize a CIDR (or a bare IP, treated as /32 or /128).
 * Host bits are cleared, so "10.0.0.5/8" becomes "10.0.0.0/8".
 * Returns null for anything that is not a valid IP or CIDR.
 */
export function parseCidr(input) {
  if (typeof input !== 'string') return null;
  const text = input.trim();
  if (!text) return null;
  const [addr, len, extra] = text.split('/');
  if (extra !== undefined) return null;
  const version = isIP(addr);
  if (!version) return null;
  const bits = version === 4 ? 32 : 128;
  const prefix = len === undefined ? bits : Number(len);
  if (!Number.isInteger(prefix) || prefix < 0 || prefix > bits || (len !== undefined && !/^\d+$/.test(len))) return null;
  const value = version === 4 ? ipv4ToBigInt(addr) : ipv6ToBigInt(addr);
  const hostBits = BigInt(bits - prefix);
  const start = (value >> hostBits) << hostBits;
  const end = start | ((1n << hostBits) - 1n);
  const address = version === 4 ? bigIntToIPv4(start) : bigIntToIPv6(start);
  return { cidr: `${address}/${prefix}`, version, prefix, start, end };
}

export function parseIp(input) {
  const version = isIP(String(input).trim());
  if (!version) return null;
  const s = String(input).trim();
  return { version, value: version === 4 ? ipv4ToBigInt(s) : ipv6ToBigInt(s) };
}

// Sort: IPv4 before IPv6, then by network address, then by prefix length.
export function compareParsed(a, b) {
  if (a.version !== b.version) return a.version - b.version;
  if (a.start !== b.start) return a.start < b.start ? -1 : 1;
  return a.prefix - b.prefix;
}

/**
 * Merge CIDRs into the smallest list that covers exactly the same addresses.
 * Overlapping and adjacent ranges are combined. Input: CIDR strings of one IP version.
 */
export function aggregate(cidrs) {
  const parsed = cidrs.map(parseCidr).filter(Boolean);
  if (!parsed.length) return [];
  const version = parsed[0].version;
  const bits = version === 4 ? 32 : 128;
  parsed.sort((a, b) => (a.start < b.start ? -1 : a.start > b.start ? 1 : 0));

  // 1. Merge into continuous spans.
  const spans = [];
  for (const { start, end } of parsed) {
    const last = spans[spans.length - 1];
    if (last && start <= last.end + 1n) {
      if (end > last.end) last.end = end;
    } else {
      spans.push({ start, end });
    }
  }

  // 2. Split each span into the fewest aligned CIDR blocks.
  const out = [];
  const fmt = version === 4 ? bigIntToIPv4 : bigIntToIPv6;
  for (let { start, end } of spans) {
    while (start <= end) {
      let size = start === 0n ? bits : 0;
      if (start !== 0n) while (size < bits && ((start >> BigInt(size)) & 1n) === 0n) size++;
      while (size > 0 && start + (1n << BigInt(size)) - 1n > end) size--;
      out.push(`${fmt(start)}/${bits - size}`);
      start += 1n << BigInt(size);
    }
  }
  return out;
}

export function contains(parsedCidr, parsedIp) {
  return parsedCidr.version === parsedIp.version
    && parsedIp.value >= parsedCidr.start
    && parsedIp.value <= parsedCidr.end;
}
