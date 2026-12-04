// Every provider reads ONLY the provider's own official, published feed.
// Each `fetch` returns rows of { cidr, service, region } (service/region may be '').
// Each `parse` is kept separate from the download so it can be unit-tested offline.

const UA = 'cloud-ip-ranges (+https://github.com/ip-ranges/cloud-ip-ranges)';

export async function getText(url, { headers = {}, retries = 3 } = {}) {
  let lastError;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': UA, ...headers },
        signal: AbortSignal.timeout(60_000),
        redirect: 'follow',
      });
      if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
      return await res.text();
    } catch (err) {
      lastError = err;
      if (attempt < retries) await new Promise((r) => setTimeout(r, 2000 * attempt));
    }
  }
  throw lastError;
}

const getJson = async (url, opts) => JSON.parse(await getText(url, opts));

const textLines = (text) => text
  .split(/\r?\n/)
  .map((l) => l.trim())
  .filter((l) => l && !l.startsWith('#'));

// ---------------------------------------------------------------- parsers

export const parsers = {
  aws: (json) => [
    ...(json.prefixes || []).map((p) => ({ cidr: p.ip_prefix, service: p.service, region: p.region })),
    ...(json.ipv6_prefixes || []).map((p) => ({ cidr: p.ipv6_prefix, service: p.service, region: p.region })),
  ],

  gcp: (json) => (json.prefixes || []).map((p) => ({
    cidr: p.ipv4Prefix || p.ipv6Prefix,
    service: p.service || '',
    region: p.scope || '',
  })),

  azure: (json) => (json.values || []).flatMap((v) => {
    const props = v.properties || {};
    const service = props.systemService || String(v.name || '').split('.')[0];
    return (props.addressPrefixes || []).map((cidr) => ({ cidr, service, region: props.region || '' }));
  }),

  oracle: (json) => (json.regions || []).flatMap((r) => (r.cidrs || []).flatMap((c) => {
    const tags = c.tags && c.tags.length ? c.tags : [''];
    return tags.map((tag) => ({ cidr: c.cidr, service: tag, region: r.region || '' }));
  })),

  // Plain text, one CIDR per line
  lines: (text) => textLines(text).map((cidr) => ({ cidr, service: '', region: '' })),

  fastly: (json) => [...(json.addresses || []), ...(json.ipv6_addresses || [])]
    .map((cidr) => ({ cidr, service: '', region: '' })),

  // Geofeed CSV (RFC 8805): prefix,country,region,city,postal
  // Header or other non-IP lines are dropped later by validation.
  geofeed: (text) => textLines(text).map((line) => {
    const [cidr, country = '', region = ''] = line.split(',').map((s) => s.trim());
    return { cidr, service: '', region: region || country };
  }),

  // Vultr publishes its geofeed as JSON: { subnets: [{ ip_prefix, alpha2code, region, city }] }
  vultr: (json) => (json.subnets || []).map((s) => ({
    cidr: s.ip_prefix,
    service: '',
    region: s.region || s.alpha2code || '',
  })),

  github: (json) => Object.entries(json).flatMap(([key, value]) => (Array.isArray(value)
    ? value.filter((v) => typeof v === 'string' && /^[0-9a-f.:]+\/\d+$/i.test(v)).map((cidr) => ({ cidr, service: key, region: '' }))
    : [])),
};

// ---------------------------------------------------------------- providers

export const providers = [
  {
    id: 'aws',
    website: 'https://aws.amazon.com',
    description: "The largest public cloud. The feed covers EC2, S3, CloudFront, Route 53 and every other AWS service, by region.",
    name: 'Amazon Web Services',
    category: 'cloud',
    source: 'https://ip-ranges.amazonaws.com/ip-ranges.json',
    docs: 'https://docs.aws.amazon.com/vpc/latest/userguide/aws-ip-ranges.html',
    fetch: async () => parsers.aws(await getJson('https://ip-ranges.amazonaws.com/ip-ranges.json')),
  },
  {
    id: 'google-cloud',
    website: 'https://cloud.google.com',
    description: "Ranges used by Google Cloud customer resources (Compute Engine, GKE, Cloud Run and more), by region. Does not include Google's own services such as Search or Gmail.",
    name: 'Google Cloud',
    category: 'cloud',
    source: 'https://www.gstatic.com/ipranges/cloud.json',
    docs: 'https://cloud.google.com/compute/docs/faq#find_ip_range',
    fetch: async () => parsers.gcp(await getJson('https://www.gstatic.com/ipranges/cloud.json')),
  },
  {
    id: 'azure',
    website: 'https://azure.microsoft.com',
    description: "Microsoft Azure public cloud ranges from the weekly Service Tags file, with the Azure service and region for each range.",
    name: 'Microsoft Azure',
    category: 'cloud',
    source: 'https://www.microsoft.com/en-us/download/details.aspx?id=56519',
    docs: 'https://learn.microsoft.com/en-us/azure/virtual-network/service-tags-overview',
    fetch: async () => {
      // The weekly JSON file name changes, so find the current link on the download page.
      const pages = [
        'https://www.microsoft.com/en-us/download/details.aspx?id=56519',
        'https://www.microsoft.com/en-us/download/confirmation.aspx?id=56519',
      ];
      for (const page of pages) {
        try {
          const html = await getText(page, { headers: { 'User-Agent': 'Mozilla/5.0' } });
          const match = html.match(/https:\/\/download\.microsoft\.com\/download\/[^"'\s]+ServiceTags_Public_\d+\.json/);
          if (match) return parsers.azure(await getJson(match[0]));
        } catch { /* try the next page */ }
      }
      throw new Error('Could not find the Azure Service Tags JSON link');
    },
  },
  {
    id: 'oracle',
    website: 'https://www.oracle.com/cloud/',
    description: "Oracle Cloud Infrastructure (OCI) public ranges, by region, tagged OCI or OSN (Oracle Services Network).",
    name: 'Oracle Cloud Infrastructure',
    category: 'cloud',
    source: 'https://docs.oracle.com/en-us/iaas/tools/public_ip_ranges.json',
    docs: 'https://docs.oracle.com/en-us/iaas/Content/General/Concepts/addressranges.htm',
    fetch: async () => parsers.oracle(await getJson('https://docs.oracle.com/en-us/iaas/tools/public_ip_ranges.json')),
  },
  {
    id: 'cloudflare',
    website: 'https://www.cloudflare.com',
    description: "Cloudflare's edge network. Traffic proxied through Cloudflare reaches your origin from these ranges.",
    name: 'Cloudflare',
    category: 'cdn',
    source: 'https://www.cloudflare.com/ips/',
    docs: 'https://www.cloudflare.com/ips/',
    fetch: async () => [
      ...parsers.lines(await getText('https://www.cloudflare.com/ips-v4')),
      ...parsers.lines(await getText('https://www.cloudflare.com/ips-v6')),
    ],
  },
  {
    id: 'fastly',
    website: 'https://www.fastly.com',
    description: "Fastly's edge cloud and CDN. Requests to your origin through Fastly come from these ranges.",
    name: 'Fastly',
    category: 'cdn',
    source: 'https://api.fastly.com/public-ip-list',
    docs: 'https://www.fastly.com/documentation/reference/api/utils/public-ip-list/',
    fetch: async () => parsers.fastly(await getJson('https://api.fastly.com/public-ip-list')),
  },
  {
    id: 'digitalocean',
    website: 'https://www.digitalocean.com',
    description: "DigitalOcean Droplets, App Platform and other services, from DigitalOcean's official geofeed.",
    name: 'DigitalOcean',
    category: 'hosting',
    source: 'https://digitalocean.com/geo/google.csv',
    docs: 'https://docs.digitalocean.com/products/networking/',
    fetch: async () => parsers.geofeed(await getText('https://digitalocean.com/geo/google.csv')),
  },
  {
    id: 'linode',
    website: 'https://www.linode.com',
    description: "Linode (now Akamai Cloud) compute ranges, from Linode's official geofeed.",
    name: 'Linode (Akamai Cloud)',
    category: 'hosting',
    source: 'https://geoip.linode.com/',
    docs: 'https://www.linode.com/docs/',
    fetch: async () => parsers.geofeed(await getText('https://geoip.linode.com/')),
  },
  {
    id: 'vultr',
    website: 'https://www.vultr.com',
    description: "Vultr cloud compute ranges, from Vultr's official geofeed (published under its parent company, Constant).",
    name: 'Vultr',
    category: 'hosting',
    source: 'https://geofeed.constant.com/?json',
    docs: 'https://geofeed.constant.com/',
    fetch: async () => parsers.vultr(await getJson('https://geofeed.constant.com/?json')),
  },
  {
    id: 'github',
    website: 'https://github.com',
    description: "GitHub's own addresses: web, API, git, webhooks (hooks), Actions runners, Pages, Packages and more, by purpose.",
    name: 'GitHub',
    category: 'saas',
    source: 'https://api.github.com/meta',
    docs: 'https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/about-githubs-ip-addresses',
    fetch: async () => {
      const headers = process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {};
      return parsers.github(await getJson('https://api.github.com/meta', { headers }));
    },
  },
];
