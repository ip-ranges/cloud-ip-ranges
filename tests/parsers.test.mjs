// Offline tests: small samples in each provider's real feed format.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parsers } from '../scripts/providers.mjs';
import { buildRanges, checkShrink, diffRanges, uniqueIPv4Addresses } from '../scripts/update.mjs';

test('aws', () => {
  const rows = parsers.aws({
    prefixes: [{ ip_prefix: '3.5.140.0/22', region: 'ap-northeast-2', service: 'AMAZON' }],
    ipv6_prefixes: [{ ipv6_prefix: '2600:1f14::/35', region: 'us-west-2', service: 'EC2' }],
  });
  assert.deepEqual(rows, [
    { cidr: '3.5.140.0/22', service: 'AMAZON', region: 'ap-northeast-2' },
    { cidr: '2600:1f14::/35', service: 'EC2', region: 'us-west-2' },
  ]);
});

test('google (cloud.json and goog.json)', () => {
  const rows = parsers.google({
    prefixes: [
      { ipv4Prefix: '34.1.208.0/20', service: 'Google Cloud', scope: 'africa-south1' },
      { ipv6Prefix: '2600:1900:8000::/44', service: 'Google Cloud', scope: 'us-east1' },
    ],
  });
  assert.equal(rows.length, 2);
  assert.deepEqual(rows[1], { cidr: '2600:1900:8000::/44', service: 'Google Cloud', region: 'us-east1' });
});

test('azure', () => {
  const rows = parsers.azure({
    values: [
      { name: 'Storage.EastUS', properties: { region: 'eastus', systemService: 'AzureStorage', addressPrefixes: ['20.38.98.0/24', '2603:1030:208::/47'] } },
      { name: 'AzureCloud', properties: { region: '', systemService: '', addressPrefixes: ['20.38.98.0/24'] } },
    ],
  });
  assert.deepEqual(rows[0], { cidr: '20.38.98.0/24', service: 'AzureStorage', region: 'eastus' });
  assert.deepEqual(rows[2], { cidr: '20.38.98.0/24', service: 'AzureCloud', region: '' });
});

test('oracle', () => {
  const rows = parsers.oracle({
    regions: [{ region: 'us-phoenix-1', cidrs: [{ cidr: '129.146.0.0/21', tags: ['OCI', 'OSN'] }, { cidr: '134.70.8.0/21' }] }],
  });
  assert.deepEqual(rows, [
    { cidr: '129.146.0.0/21', service: 'OCI', region: 'us-phoenix-1' },
    { cidr: '129.146.0.0/21', service: 'OSN', region: 'us-phoenix-1' },
    { cidr: '134.70.8.0/21', service: '', region: 'us-phoenix-1' },
  ]);
});

test('plain text lines (cloudflare)', () => {
  assert.deepEqual(parsers.lines('173.245.48.0/20\n# comment\n\n103.21.244.0/22\r\n').map((r) => r.cidr), ['173.245.48.0/20', '103.21.244.0/22']);
});

test('fastly', () => {
  assert.equal(parsers.fastly({ addresses: ['23.235.32.0/20'], ipv6_addresses: ['2a04:4e40::/32'] }).length, 2);
});

test('geofeed csv (digitalocean, linode)', () => {
  const rows = parsers.geofeed('# ip_prefix,alpha2code,region,city,postal_code\n5.101.96.0/21,NL,NL-NH,Amsterdam,1098\n2600:3c00::/32,US,,Richardson,\n');
  assert.deepEqual(rows, [
    { cidr: '5.101.96.0/21', service: '', region: 'NL-NH' },
    { cidr: '2600:3c00::/32', service: '', region: 'US' },
  ]);
});

test('github meta keeps only CIDR arrays', () => {
  const rows = parsers.github({
    verifiable_password_authentication: false,
    ssh_keys: ['ssh-ed25519 AAAA'],
    hooks: ['192.30.252.0/22', '2a0a:a440::/29'],
    domains: { website: ['*.github.com'] },
  });
  assert.deepEqual(rows.map((r) => r.cidr), ['192.30.252.0/22', '2a0a:a440::/29']);
  assert.equal(rows[0].service, 'hooks');
});

test('buildRanges validates, merges duplicates and sorts', () => {
  const { ranges, invalid } = buildRanges([
    { cidr: '2600:1f14::/35', service: 'EC2', region: 'us-west-2' },
    { cidr: '3.5.140.0/22', service: 'S3', region: 'ap-northeast-2' },
    { cidr: '3.5.140.0/22', service: 'AMAZON', region: 'ap-northeast-2' },
    { cidr: 'ip_prefix', service: '', region: '' },
    { cidr: '3.0.0.0/15', service: 'EC2', region: '' },
  ]);
  assert.equal(invalid, 1);
  assert.deepEqual(ranges.map((r) => r.cidr), ['3.0.0.0/15', '3.5.140.0/22', '2600:1f14::/35']);
  assert.deepEqual(ranges[1].services, ['AMAZON', 'S3']);
  assert.deepEqual(ranges[1].regions, ['ap-northeast-2']);
});

test('vultr geofeed json', () => {
  const rows = parsers.vultr({ subnets: [
    { ip_prefix: '45.32.0.0/21', alpha2code: 'JP', region: 'JP-13', city: 'Tokyo' },
    { ip_prefix: '2001:19f0::/38', alpha2code: 'US', region: '', city: '' },
  ] });
  assert.deepEqual(rows, [
    { cidr: '45.32.0.0/21', service: '', region: 'JP-13' },
    { cidr: '2001:19f0::/38', service: '', region: 'US' },
  ]);
});

test('uniqueIPv4Addresses counts overlaps once', () => {
  const ranges = [
    { cidr: '10.0.0.0/24', ip_version: 4 },
    { cidr: '10.0.0.128/25', ip_version: 4 }, // inside the /24
    { cidr: '10.0.1.0/24', ip_version: 4 },   // adjacent
    { cidr: '2001:db8::/32', ip_version: 6 }, // ignored
  ];
  assert.equal(uniqueIPv4Addresses(ranges), 512);
});

test('ipArray (bunny, quic.cloud)', () => {
  assert.deepEqual(parsers.ipArray(['89.187.188.227', ' 2400:52e0:1500::714:1 ', 5]).map((r) => r.cidr), ['89.187.188.227', '2400:52e0:1500::714:1']);
  assert.deepEqual(parsers.ipArray({ not: 'an array' }), []);
});

test('microsoft 365', () => {
  const rows = parsers.microsoft365([
    { id: 1, serviceArea: 'Exchange', serviceAreaDisplayName: 'Exchange Online', ips: ['13.107.6.152/31', '2603:1006::/40'] },
    { id: 2, serviceArea: 'Common', urls: ['*.example'] },
  ]);
  assert.deepEqual(rows, [
    { cidr: '13.107.6.152/31', service: 'Exchange Online', region: '' },
    { cidr: '2603:1006::/40', service: 'Exchange Online', region: '' },
  ]);
});

test('atlassian', () => {
  const rows = parsers.atlassian({ items: [{ cidr: '52.82.172.0/22', product: ['jira', 'confluence'], region: ['cn-northwest-1'] }] });
  assert.deepEqual(rows.map((r) => r.service), ['jira', 'confluence']);
  assert.equal(rows[0].region, 'cn-northwest-1');
});

test('datadog', () => {
  const rows = parsers.datadog({
    version: 63,
    modified: '2026-08-12T00:00:00',
    webhooks: { prefixes_ipv4: ['3.233.144.0/20'], prefixes_ipv6: ['2600:1f18:24e6:b900::/56'] },
  });
  assert.deepEqual(rows, [
    { cidr: '3.233.144.0/20', service: 'webhooks', region: '' },
    { cidr: '2600:1f18:24e6:b900::/56', service: 'webhooks', region: '' },
  ]);
});

test('anyCidrs finds IPs anywhere in JSON (stripe, gcore)', () => {
  const rows = parsers.anyCidrs({ WEBHOOKS: ['3.18.12.63', '3.130.192.231'], meta: { note: 'hello', v: 2 }, addresses_v6: ['2a03:90c0::/32'] });
  assert.deepEqual(rows.map((r) => r.cidr), ['3.18.12.63', '3.130.192.231', '2a03:90c0::/32']);
  assert.equal(rows[0].service, 'WEBHOOKS');
});

test('checkShrink rejects a sudden drop', () => {
  assert.doesNotThrow(() => checkShrink(undefined, 5, false));
  assert.doesNotThrow(() => checkShrink(100, 60, false));
  assert.throws(() => checkShrink(100, 40, false), /dropped from 100 to 40/);
  assert.doesNotThrow(() => checkShrink(100, 40, true));
});

test('diffRanges', () => {
  const d = diffRanges([{ cidr: '10.0.0.0/8' }, { cidr: '192.0.2.0/24' }], [{ cidr: '10.0.0.0/8' }, { cidr: '198.51.100.0/24' }]);
  assert.deepEqual(d, { added: ['198.51.100.0/24'], removed: ['192.0.2.0/24'] });
});
