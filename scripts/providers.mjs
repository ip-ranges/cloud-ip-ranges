// Every provider reads ONLY the provider's own official, published feed.
// Each `fetch` returns rows of { cidr, service, region } (service/region may be '').
// Parsers are kept separate from downloads so they can be unit-tested offline.
//
// Providers are listed by category; the README follows this order.

const UA = 'cloud-ip-ranges (+https://github.com/ip-ranges/cloud-ip-ranges)';
// Microsoft's download page refuses non-browser clients.
const BROWSER_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';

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

const getJson = async (url, opts = {}) => JSON.parse(await getText(url, {
  ...opts, headers: { Accept: 'application/json', ...(opts.headers || {}) },
}));

const textLines = (text) => text
  .split(/\r?\n/)
  .map((l) => l.trim())
  .filter((l) => l && !l.startsWith('#'));

const IP_OR_CIDR = /^[0-9a-f.:]+(\/\d{1,3})?$/i;

// ---------------------------------------------------------------- parsers

export const parsers = {
  aws: (json) => [
    ...(json.prefixes || []).map((p) => ({ cidr: p.ip_prefix, service: p.service, region: p.region })),
    ...(json.ipv6_prefixes || []).map((p) => ({ cidr: p.ipv6_prefix, service: p.service, region: p.region })),
  ],

  // Google Cloud (cloud.json) and all Google services (goog.json) share this format.
  google: (json) => (json.prefixes || []).map((p) => ({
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

  // Plain text, one CIDR or IP per line
  lines: (text) => textLines(text).map((cidr) => ({ cidr, service: '', region: '' })),

  // JSON array of IPs or CIDRs
  ipArray: (json) => (Array.isArray(json) ? json : [])
    .filter((v) => typeof v === 'string')
    .map((cidr) => ({ cidr: cidr.trim(), service: '', region: '' })),

  fastly: (json) => [...(json.addresses || []), ...(json.ipv6_addresses || [])]
    .map((cidr) => ({ cidr, service: '', region: '' })),

  // Geofeed CSV (RFC 8805): prefix,country,region,city,postal. Non-IP lines are dropped by validation.
  geofeed: (text) => textLines(text).map((line) => {
    const [cidr, country = '', region = ''] = line.split(',').map((s) => s.trim());
    return { cidr, service: '', region: region || country };
  }),

  // Vultr geofeed JSON: { subnets: [{ ip_prefix, alpha2code, region, city }] }
  vultr: (json) => (json.subnets || []).map((s) => ({
    cidr: s.ip_prefix,
    service: '',
    region: s.region || s.alpha2code || '',
  })),

  // GitHub meta: { hooks: [...], web: [...], actions: [...], ... }
  github: (json) => Object.entries(json).flatMap(([key, value]) => (Array.isArray(value)
    ? value.filter((v) => typeof v === 'string' && /^[0-9a-f.:]+\/\d+$/i.test(v)).map((cidr) => ({ cidr, service: key, region: '' }))
    : [])),

  // Microsoft 365 endpoints: [{ serviceArea, serviceAreaDisplayName, ips: [...] }]
  microsoft365: (json) => (Array.isArray(json) ? json : []).flatMap((e) => (e.ips || [])
    .map((cidr) => ({ cidr, service: e.serviceAreaDisplayName || e.serviceArea || '', region: '' }))),

  // Atlassian: { items: [{ cidr, product: [...], region: [...] }] }
  atlassian: (json) => (json.items || []).flatMap((i) => {
    const products = i.product && i.product.length ? i.product : [''];
    const regions = i.region && i.region.length ? i.region : [''];
    return products.flatMap((service) => regions.map((region) => ({ cidr: i.cidr, service, region })));
  }),

  // Datadog: { <service>: { prefixes_ipv4: [...], prefixes_ipv6: [...] }, version, modified }
  datadog: (json) => Object.entries(json).flatMap(([service, value]) => (value && typeof value === 'object' && !Array.isArray(value)
    ? [...(value.prefixes_ipv4 || []), ...(value.prefixes_ipv6 || [])].map((cidr) => ({ cidr, service, region: '' }))
    : [])),

  // Any JSON: collect every string that looks like an IP or CIDR, using the nearest
  // object key as the service. Used where the exact feed layout varies.
  anyCidrs: (json, service = '') => {
    if (typeof json === 'string') return IP_OR_CIDR.test(json.trim()) ? [{ cidr: json.trim(), service, region: '' }] : [];
    if (Array.isArray(json)) return json.flatMap((v) => parsers.anyCidrs(v, service));
    if (json && typeof json === 'object') return Object.entries(json).flatMap(([k, v]) => parsers.anyCidrs(v, service || k));
    return [];
  },
};

// ---------------------------------------------------------------- providers

export const categories = {
  cloud: 'Cloud platforms',
  cdn: 'CDN & edge',
  hosting: 'Hosting & VPS',
  saas: 'SaaS & services',
};

export const providers = [
  // ------------------------------------------------------------ cloud
  {
    id: 'aws',
    name: 'Amazon Web Services',
    category: 'cloud',
    website: 'https://aws.amazon.com',
    description: 'The largest public cloud. The feed covers EC2, S3, CloudFront, Route 53 and every other AWS service, by region.',
    source: 'https://ip-ranges.amazonaws.com/ip-ranges.json',
    docs: 'https://docs.aws.amazon.com/vpc/latest/userguide/aws-ip-ranges.html',
    fetch: async () => parsers.aws(await getJson('https://ip-ranges.amazonaws.com/ip-ranges.json')),
  },
  {
    id: 'azure',
    name: 'Microsoft Azure',
    category: 'cloud',
    website: 'https://azure.microsoft.com',
    description: 'Microsoft Azure public cloud ranges from the weekly Service Tags file, with the Azure service and region for each range.',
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
          const html = await getText(page, { headers: { 'User-Agent': BROWSER_UA, Accept: 'text/html' } });
          const match = html.match(/https:\/\/download\.microsoft\.com\/download\/[^"'\s]+ServiceTags_Public_\d+\.json/);
          if (match) return parsers.azure(await getJson(match[0]));
        } catch { /* try the next page */ }
      }
      throw new Error('Could not find the Azure Service Tags JSON link');
    },
  },
  {
    id: 'google-cloud',
    name: 'Google Cloud',
    category: 'cloud',
    website: 'https://cloud.google.com',
    description: "Ranges used by Google Cloud customer resources (Compute Engine, GKE, Cloud Run and more), by region. Does not include Google's own services such as Search or Gmail; see google.",
    source: 'https://www.gstatic.com/ipranges/cloud.json',
    docs: 'https://cloud.google.com/compute/docs/faq#find_ip_range',
    fetch: async () => parsers.google(await getJson('https://www.gstatic.com/ipranges/cloud.json')),
  },
  {
    id: 'oracle',
    name: 'Oracle Cloud Infrastructure',
    category: 'cloud',
    website: 'https://www.oracle.com/cloud/',
    description: 'Oracle Cloud Infrastructure (OCI) public ranges, by region, tagged OCI or OSN (Oracle Services Network).',
    source: 'https://docs.oracle.com/en-us/iaas/tools/public_ip_ranges.json',
    docs: 'https://docs.oracle.com/en-us/iaas/Content/General/Concepts/addressranges.htm',
    fetch: async () => parsers.oracle(await getJson('https://docs.oracle.com/en-us/iaas/tools/public_ip_ranges.json')),
  },

  // ------------------------------------------------------------ cdn
  {
    id: 'cloudflare',
    name: 'Cloudflare',
    category: 'cdn',
    website: 'https://www.cloudflare.com',
    description: "Cloudflare's edge network. Traffic proxied through Cloudflare reaches your origin from these ranges.",
    source: 'https://www.cloudflare.com/ips/',
    docs: 'https://www.cloudflare.com/ips/',
    fetch: async () => [
      ...parsers.lines(await getText('https://www.cloudflare.com/ips-v4')),
      ...parsers.lines(await getText('https://www.cloudflare.com/ips-v6')),
    ],
  },
  {
    id: 'fastly',
    name: 'Fastly',
    category: 'cdn',
    website: 'https://www.fastly.com',
    description: "Fastly's edge cloud and CDN. Requests to your origin through Fastly come from these ranges.",
    source: 'https://api.fastly.com/public-ip-list',
    docs: 'https://www.fastly.com/documentation/reference/api/utils/public-ip-list/',
    fetch: async () => parsers.fastly(await getJson('https://api.fastly.com/public-ip-list')),
  },
  {
    id: 'bunny',
    name: 'Bunny.net',
    category: 'cdn',
    website: 'https://bunny.net',
    description: "Bunny.net (BunnyCDN) edge server addresses. Requests to your origin through Bunny come from these IPs.",
    source: 'https://bunnycdn.com/api/system/edgeserverlist',
    docs: 'https://support.bunny.net/hc/en-us/articles/115003578911-How-to-detect-when-BunnyCDN-PoP-servers-are-accessing-your-backend',
    fetch: async () => [
      ...parsers.ipArray(await getJson('https://bunnycdn.com/api/system/edgeserverlist')),
      ...parsers.ipArray(await getJson('https://bunnycdn.com/api/system/edgeserverlist/ipv6')),
    ],
  },
  {
    id: 'gcore',
    name: 'Gcore',
    category: 'cdn',
    website: 'https://gcore.com',
    description: 'Gcore CDN edge addresses, from the public IP list in the Gcore API.',
    source: 'https://api.gcore.com/cdn/public-ip-list',
    docs: 'https://api.gcore.com/docs/cdn',
    fetch: async () => parsers.anyCidrs(await getJson('https://api.gcore.com/cdn/public-ip-list'))
      .map((r) => ({ ...r, service: '' })),
  },
  {
    id: 'cachefly',
    name: 'CacheFly',
    category: 'cdn',
    website: 'https://www.cachefly.com',
    description: 'CacheFly CDN addresses that fetch content from origin servers.',
    source: 'https://cachefly.cachefly.net/ips/cdn.txt',
    docs: 'https://cachefly.cachefly.net/ips/cdn.txt',
    fetch: async () => parsers.lines(await getText('https://cachefly.cachefly.net/ips/cdn.txt')),
  },
  {
    id: 'quic-cloud',
    name: 'QUIC.cloud',
    category: 'cdn',
    website: 'https://www.quic.cloud',
    description: 'QUIC.cloud CDN node addresses (the CDN behind LiteSpeed Cache for WordPress).',
    source: 'https://www.quic.cloud/ips?json',
    docs: 'https://docs.quic.cloud/',
    fetch: async () => parsers.ipArray(await getJson('https://www.quic.cloud/ips?json')),
  },

  // ------------------------------------------------------------ hosting
  {
    id: 'digitalocean',
    name: 'DigitalOcean',
    category: 'hosting',
    website: 'https://www.digitalocean.com',
    description: "DigitalOcean Droplets, App Platform and other services, from DigitalOcean's official geofeed.",
    source: 'https://digitalocean.com/geo/google.csv',
    docs: 'https://docs.digitalocean.com/products/networking/',
    fetch: async () => parsers.geofeed(await getText('https://digitalocean.com/geo/google.csv')),
  },
  {
    id: 'linode',
    name: 'Linode (Akamai Cloud)',
    category: 'hosting',
    website: 'https://www.linode.com',
    description: "Linode (now Akamai Cloud) compute ranges, from Linode's official geofeed.",
    source: 'https://geoip.linode.com/',
    docs: 'https://www.linode.com/docs/',
    fetch: async () => parsers.geofeed(await getText('https://geoip.linode.com/')),
  },
  {
    id: 'vultr',
    name: 'Vultr',
    category: 'hosting',
    website: 'https://www.vultr.com',
    description: "Vultr cloud compute ranges, from Vultr's official geofeed (published under its parent company, Constant).",
    source: 'https://geofeed.constant.com/?json',
    docs: 'https://geofeed.constant.com/',
    fetch: async () => parsers.vultr(await getJson('https://geofeed.constant.com/?json')),
  },

  // ------------------------------------------------------------ saas
  {
    id: 'google',
    name: 'Google (all services)',
    category: 'saas',
    website: 'https://www.google.com',
    description: "Every IP range Google uses for its own services and for Google Cloud customers. To get Google's own services only, subtract google-cloud.",
    source: 'https://www.gstatic.com/ipranges/goog.json',
    docs: 'https://support.google.com/a/answer/10026322',
    fetch: async () => parsers.google(await getJson('https://www.gstatic.com/ipranges/goog.json')),
  },
  {
    id: 'microsoft-365',
    name: 'Microsoft 365',
    category: 'saas',
    website: 'https://www.microsoft.com/microsoft-365',
    description: 'Microsoft 365 (Exchange Online, SharePoint, Teams and more) addresses from the official Microsoft 365 IP web service.',
    source: 'https://endpoints.office.com/endpoints/worldwide',
    docs: 'https://learn.microsoft.com/en-us/microsoft-365/enterprise/microsoft-365-ip-web-service',
    fetch: async () => {
      // The service occasionally answers without its IPv6 ranges; the full list always has them.
      let rows = [];
      for (let attempt = 1; attempt <= 4; attempt++) {
        rows = parsers.microsoft365(await getJson(
          'https://endpoints.office.com/endpoints/worldwide?clientrequestid=b10c5ed1-bad1-445f-b386-b919946339a7&NoIPv6=false',
        ));
        if (rows.some((r) => r.cidr.includes(':'))) return rows;
        await new Promise((r) => setTimeout(r, 3000 * attempt));
      }
      throw new Error('response had no IPv6 ranges after 4 tries (incomplete)');
    },
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'saas',
    website: 'https://github.com',
    description: "GitHub's own addresses: web, API, git, webhooks (hooks), Actions runners, Pages, Packages and more, by purpose.",
    source: 'https://api.github.com/meta',
    docs: 'https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/about-githubs-ip-addresses',
    fetch: async () => {
      const headers = process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {};
      return parsers.github(await getJson('https://api.github.com/meta', { headers }));
    },
  },
  {
    id: 'atlassian',
    name: 'Atlassian',
    category: 'saas',
    website: 'https://www.atlassian.com',
    description: 'Atlassian cloud products (Jira, Confluence, Bitbucket and more), by product and region.',
    source: 'https://ip-ranges.atlassian.com/',
    docs: 'https://support.atlassian.com/organization-administration/docs/ip-addresses-and-domains-for-atlassian-cloud-products/',
    fetch: async () => parsers.atlassian(await getJson('https://ip-ranges.atlassian.com/')),
  },
  {
    id: 'datadog',
    name: 'Datadog',
    category: 'saas',
    website: 'https://www.datadoghq.com',
    description: 'Datadog addresses by purpose: webhooks, synthetics, API, agents and more (US1 site).',
    source: 'https://ip-ranges.datadoghq.com/',
    docs: 'https://docs.datadoghq.com/api/latest/ip-ranges/',
    fetch: async () => parsers.datadog(await getJson('https://ip-ranges.datadoghq.com/')),
  },
  {
    id: 'stripe',
    name: 'Stripe',
    category: 'saas',
    website: 'https://stripe.com',
    description: 'Addresses Stripe sends webhooks from. Allow these to receive Stripe events.',
    source: 'https://stripe.com/files/ips/ips_webhooks.json',
    docs: 'https://docs.stripe.com/ips',
    fetch: async () => parsers.anyCidrs(await getJson('https://stripe.com/files/ips/ips_webhooks.json'))
      .map((r) => ({ ...r, service: 'webhooks' })),
  },
  {
    id: 'telegram',
    name: 'Telegram',
    category: 'saas',
    website: 'https://telegram.org',
    description: "Telegram's server networks, including the addresses Telegram bot webhooks come from.",
    source: 'https://core.telegram.org/resources/cidr.txt',
    docs: 'https://core.telegram.org/resources/cidr.txt',
    fetch: async () => parsers.lines(await getText('https://core.telegram.org/resources/cidr.txt')),
  },
];
