import { test } from 'node:test';
import assert from 'node:assert/strict';
import { contains, parseCidr, parseIp } from '../scripts/cidr.mjs';

test('normalizes IPv4 and clears host bits', () => {
  assert.equal(parseCidr('10.1.2.3/8').cidr, '10.0.0.0/8');
  assert.equal(parseCidr(' 192.0.2.1 ').cidr, '192.0.2.1/32');
});

test('normalizes IPv6 to canonical form', () => {
  assert.equal(parseCidr('2606:4700:0000:0000:0000:0000:0000:0000/32').cidr, '2606:4700::/32');
  assert.equal(parseCidr('2A05:D07A:A000::/40').cidr, '2a05:d07a:a000::/40');
  assert.equal(parseCidr('::1').cidr, '::1/128');
  assert.equal(parseCidr('2001:db8:0:0:1:0:0:1/128').cidr, '2001:db8::1:0:0:1/128');
});

test('rejects invalid input', () => {
  for (const bad of ['', 'abc', '10.0.0.0/33', '10.0.0.0/-1', '10.0.0.0/8/1', '300.1.1.1/8', 'ip_prefix', '::/129', '10.0.0.0/8x']) {
    assert.equal(parseCidr(bad), null, bad);
  }
});

test('contains matches the right version and range', () => {
  const net = parseCidr('52.95.110.0/24');
  assert.ok(contains(net, parseIp('52.95.110.1')));
  assert.ok(!contains(net, parseIp('52.95.111.1')));
  assert.ok(!contains(net, parseIp('::1')));
  const net6 = parseCidr('2606:4700::/32');
  assert.ok(contains(net6, parseIp('2606:4700::1111')));
  assert.ok(!contains(net6, parseIp('2606:4701::1')));
});
