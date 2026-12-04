<div align="center">

# cloud-ip-ranges

### Official cloud provider IP ranges. Simple files, updated daily.

AWS, Azure, Google Cloud, Oracle, Cloudflare, Fastly, DigitalOcean, Linode, Vultr, GitHub, Microsoft 365 and more,<br>
taken **only from each provider's own official feed**, cleaned up, and saved as **`.txt`, `.json` and `.csv` for every provider**.

[![Last update](https://img.shields.io/github/last-commit/ip-ranges/cloud-ip-ranges?label=last%20update)](https://github.com/ip-ranges/cloud-ip-ranges/commits/main)
[![Code: MIT](https://img.shields.io/badge/code-MIT-green.svg)](LICENSE)
[![Data: CC0](https://img.shields.io/badge/data-CC0-blue.svg)](LICENSE)

**IPv4** · **IPv6** · **TXT** · **JSON** · **CSV** · **merged lists** · **daily changelog** · **official sources only** · **updated daily**

[Providers](#-providers) · [Quick start](#-quick-start) · [Firewall recipes](#-firewall-recipes) · [Look up an IP](#-look-up-an-ip) · [Contribute](#-contributing) · [Sponsor](#-sponsors)

⭐ **Star this repo** if it helps &nbsp;·&nbsp; 🐞 **[Found a problem?](https://github.com/ip-ranges/cloud-ip-ranges/issues/new?template=bug.yml)** &nbsp;·&nbsp; 💖 **[Sponsor the project](#-sponsors)**

</div>

---

## 💡 Why this one?

| | |
|---|---|
| ✅ **Official sources only** | Every range comes from the provider's own published feed. No guessing from ASNs, no third-party lists. Each provider links to its source. |
| ✅ **Same files everywhere** | Every provider has the same files (`<provider>.txt`, `.json`, `.csv`, plus IPv4-only and IPv6-only lists), so once you know one you know them all. |
| ✅ **A page per provider** | Each provider folder has a README with counts, top services and regions, a sample, download links and ready-to-use firewall commands. |
| ✅ **Clean data** | Validated, de-duplicated, host bits cleared, IPv6 in canonical form, sorted. |
| ✅ **Merged lists for firewalls** | Every provider, category and the full set also come as a minimal list, so the same addresses need far fewer rules. |
| ✅ **Grouped by category** | Cloud, CDN, hosting and SaaS each have combined files, so you can block or allow a whole group with one URL. |
| ✅ **Updated daily, with a changelog** | Every feed is checked each day. Files are updated only when something changes, and the changelog records exactly which ranges were added or removed. |
| ✅ **Safe updates** | If a feed is down, or suddenly loses more than half its ranges, the last good data is kept. A file never goes empty or half-empty by accident. |
| ✅ **Free, no sign-up** | Plain files on GitHub and the jsDelivr CDN. No API key, no account. |

## 📥 Providers

Click a provider for its details page, or download a file directly.

<!-- PROVIDERS:START -->
<!-- Generated automatically every day. Do not edit by hand. -->
**20 providers** · **69,418** IPv4 and **27,652** IPv6 ranges · **205,911,206** IPv4 addresses

🕒 Last checked **2026-12-04** · last change **2026-12-04** · checked every day

### Cloud platforms

| Provider | IPv4 | IPv6 | Download | Source | Checked | Changed |
|---|---:|---:|---|---|---|---|
| **[Amazon Web Services](providers/aws/README.md)** | 8,007 | 3,538 | [txt](providers/aws/aws.txt) · [merged](providers/aws/aws-merged.txt) · [json](providers/aws/aws.json) · [csv](providers/aws/aws.csv) | [feed](https://ip-ranges.amazonaws.com/ip-ranges.json) | 2026-12-04 | 2026-12-04 |
| **[Microsoft Azure](providers/azure/README.md)** | 49,471 | 21,339 | [txt](providers/azure/azure.txt) · [merged](providers/azure/azure-merged.txt) · [json](providers/azure/azure.json) · [csv](providers/azure/azure.csv) | [feed](https://www.microsoft.com/en-us/download/details.aspx?id=56519) | 2026-12-04 | 2026-12-04 |
| **[Google Cloud](providers/google-cloud/README.md)** | 1,058 | 95 | [txt](providers/google-cloud/google-cloud.txt) · [merged](providers/google-cloud/google-cloud-merged.txt) · [json](providers/google-cloud/google-cloud.json) · [csv](providers/google-cloud/google-cloud.csv) | [feed](https://www.gstatic.com/ipranges/cloud.json) | 2026-12-04 | 2026-12-04 |
| **[Oracle Cloud Infrastructure](providers/oracle/README.md)** | 1,121 | 0 | [txt](providers/oracle/oracle.txt) · [merged](providers/oracle/oracle-merged.txt) · [json](providers/oracle/oracle.json) · [csv](providers/oracle/oracle.csv) | [feed](https://docs.oracle.com/en-us/iaas/tools/public_ip_ranges.json) | 2026-12-04 | 2026-12-04 |

### CDN & edge

| Provider | IPv4 | IPv6 | Download | Source | Checked | Changed |
|---|---:|---:|---|---|---|---|
| **[Cloudflare](providers/cloudflare/README.md)** | 15 | 7 | [txt](providers/cloudflare/cloudflare.txt) · [merged](providers/cloudflare/cloudflare-merged.txt) · [json](providers/cloudflare/cloudflare.json) · [csv](providers/cloudflare/cloudflare.csv) | [feed](https://www.cloudflare.com/ips/) | 2026-12-04 | 2026-12-04 |
| **[Fastly](providers/fastly/README.md)** | 21 | 3 | [txt](providers/fastly/fastly.txt) · [merged](providers/fastly/fastly-merged.txt) · [json](providers/fastly/fastly.json) · [csv](providers/fastly/fastly.csv) | [feed](https://api.fastly.com/public-ip-list) | 2026-12-04 | 2026-12-04 |
| **[Bunny.net](providers/bunny/README.md)** | 607 | 350 | [txt](providers/bunny/bunny.txt) · [merged](providers/bunny/bunny-merged.txt) · [json](providers/bunny/bunny.json) · [csv](providers/bunny/bunny.csv) | [feed](https://bunnycdn.com/api/system/edgeserverlist) | 2026-12-04 | 2026-12-04 |
| **[Gcore](providers/gcore/README.md)** | 972 | 831 | [txt](providers/gcore/gcore.txt) · [merged](providers/gcore/gcore-merged.txt) · [json](providers/gcore/gcore.json) · [csv](providers/gcore/gcore.csv) | [feed](https://api.gcore.com/cdn/public-ip-list) | 2026-12-04 | 2026-12-04 |
| **[CacheFly](providers/cachefly/README.md)** | 10 | 0 | [txt](providers/cachefly/cachefly.txt) · [merged](providers/cachefly/cachefly-merged.txt) · [json](providers/cachefly/cachefly.json) · [csv](providers/cachefly/cachefly.csv) | [feed](https://cachefly.cachefly.net/ips/cdn.txt) | 2026-12-04 | 2026-12-04 |
| **[QUIC.cloud](providers/quic-cloud/README.md)** | 151 | 0 | [txt](providers/quic-cloud/quic-cloud.txt) · [merged](providers/quic-cloud/quic-cloud-merged.txt) · [json](providers/quic-cloud/quic-cloud.json) · [csv](providers/quic-cloud/quic-cloud.csv) | [feed](https://www.quic.cloud/ips?json) | 2026-12-04 | 2026-12-04 |

### Hosting & VPS

| Provider | IPv4 | IPv6 | Download | Source | Checked | Changed |
|---|---:|---:|---|---|---|---|
| **[DigitalOcean](providers/digitalocean/README.md)** | 1,096 | 149 | [txt](providers/digitalocean/digitalocean.txt) · [merged](providers/digitalocean/digitalocean-merged.txt) · [json](providers/digitalocean/digitalocean.json) · [csv](providers/digitalocean/digitalocean.csv) | [feed](https://digitalocean.com/geo/google.csv) | 2026-12-04 | 2026-12-04 |
| **[Linode (Akamai Cloud)](providers/linode/README.md)** | 5,413 | 98 | [txt](providers/linode/linode.txt) · [merged](providers/linode/linode-merged.txt) · [json](providers/linode/linode.json) · [csv](providers/linode/linode.csv) | [feed](https://geoip.linode.com/) | 2026-12-04 | 2026-12-04 |
| **[Vultr](providers/vultr/README.md)** | 444 | 52 | [txt](providers/vultr/vultr.txt) · [merged](providers/vultr/vultr-merged.txt) · [json](providers/vultr/vultr.json) · [csv](providers/vultr/vultr.csv) | [feed](https://geofeed.constant.com/?json) | 2026-12-04 | 2026-12-04 |

### SaaS & services

| Provider | IPv4 | IPv6 | Download | Source | Checked | Changed |
|---|---:|---:|---|---|---|---|
| **[Google (all services)](providers/google/README.md)** | 132 | 16 | [txt](providers/google/google.txt) · [merged](providers/google/google-merged.txt) · [json](providers/google/google.json) · [csv](providers/google/google.csv) | [feed](https://www.gstatic.com/ipranges/goog.json) | 2026-12-04 | 2026-12-04 |
| **[Microsoft 365](providers/microsoft-365/README.md)** | 33 | 59 | [txt](providers/microsoft-365/microsoft-365.txt) · [merged](providers/microsoft-365/microsoft-365-merged.txt) · [json](providers/microsoft-365/microsoft-365.json) · [csv](providers/microsoft-365/microsoft-365.csv) | [feed](https://endpoints.office.com/endpoints/worldwide) | 2026-12-04 | 2026-12-04 |
| **[GitHub](providers/github/README.md)** | 6,012 | 2,734 | [txt](providers/github/github.txt) · [merged](providers/github/github-merged.txt) · [json](providers/github/github.json) · [csv](providers/github/github.csv) | [feed](https://api.github.com/meta) | 2026-12-04 | 2026-12-04 |
| **[Atlassian](providers/atlassian/README.md)** | 115 | 60 | [txt](providers/atlassian/atlassian.txt) · [merged](providers/atlassian/atlassian-merged.txt) · [json](providers/atlassian/atlassian.json) · [csv](providers/atlassian/atlassian.csv) | [feed](https://ip-ranges.atlassian.com/) | 2026-12-04 | 2026-12-04 |
| **[Datadog](providers/datadog/README.md)** | 146 | 2 | [txt](providers/datadog/datadog.txt) · [merged](providers/datadog/datadog-merged.txt) · [json](providers/datadog/datadog.json) · [csv](providers/datadog/datadog.csv) | [feed](https://ip-ranges.datadoghq.com/) | 2026-12-04 | 2026-12-04 |
| **[Stripe](providers/stripe/README.md)** | 15 | 0 | [txt](providers/stripe/stripe.txt) · [merged](providers/stripe/stripe-merged.txt) · [json](providers/stripe/stripe.json) · [csv](providers/stripe/stripe.csv) | [feed](https://stripe.com/files/ips/ips_webhooks.json) | 2026-12-04 | 2026-12-04 |
| **[Telegram](providers/telegram/README.md)** | 9 | 5 | [txt](providers/telegram/telegram.txt) · [merged](providers/telegram/telegram-merged.txt) · [json](providers/telegram/telegram.json) · [csv](providers/telegram/telegram.csv) | [feed](https://core.telegram.org/resources/cidr.txt) | 2026-12-04 | 2026-12-04 |

### Combined

| Set | Providers | IPv4 | IPv6 | Download |
|---|---:|---:|---:|---|
| **Cloud platforms** | 4 | 59,657 | 24,972 | [txt](categories/cloud/cloud.txt) · [merged](categories/cloud/cloud-merged.txt) · [json](categories/cloud/cloud.json) · [csv](categories/cloud/cloud.csv) |
| **CDN & edge** | 6 | 1,776 | 1,191 | [txt](categories/cdn/cdn.txt) · [merged](categories/cdn/cdn-merged.txt) · [json](categories/cdn/cdn.json) · [csv](categories/cdn/cdn.csv) |
| **Hosting & VPS** | 3 | 6,953 | 299 | [txt](categories/hosting/hosting.txt) · [merged](categories/hosting/hosting-merged.txt) · [json](categories/hosting/hosting.json) · [csv](categories/hosting/hosting.csv) |
| **SaaS & services** | 7 | 6,462 | 2,876 | [txt](categories/saas/saas.txt) · [merged](categories/saas/saas-merged.txt) · [json](categories/saas/saas.json) · [csv](categories/saas/saas.csv) |
| **All providers** | 20 | 69,418 | 27,652 | [txt](all/all.txt) · [merged](all/all-merged.txt) · [json](all/all.json) · [csv](all/all.csv) |
<!-- PROVIDERS:END -->

### Repository layout

Every provider, every category and the combined set have **the same six files**:

```
providers/<provider>/
  README.md               details: counts, services, regions, recent changes, sample, examples
  <provider>.txt          every range, IPv4 + IPv6, one CIDR per line
  <provider>-ipv4.txt     IPv4 only
  <provider>-ipv6.txt     IPv6 only
  <provider>-merged.txt   fewest CIDRs covering the same addresses (best for firewalls)
  <provider>.json         every range with ip_version, services and regions
  <provider>.csv          the same as CSV

categories/<category>/    cloud, cdn, hosting, saas: same six files, e.g. cdn.txt, cdn-merged.txt
all/                      every provider combined: all.txt, all-merged.txt, all.json…
providers.json            index: every provider with source, counts and last-changed date
changelog.json            ranges added and removed, per provider, per day
CHANGELOG.md              the same, readable
```

**`-merged.txt` files** combine overlapping and neighbouring ranges. They block or allow exactly the same addresses with far fewer rules: AWS goes from about 11,500 lines to about 4,100.

### URL pattern

```
https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/<provider>/<provider>.txt
https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/<provider>/<provider>.json
https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/<provider>/<provider>.csv
https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/all/all.txt
```

Also served by the jsDelivr CDN (cached, so it can lag GitHub by a few hours):

```
https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/<provider>/<provider>.txt
```

### JSON format

```json
{
  "provider": "aws",
  "name": "Amazon Web Services",
  "category": "cloud",
  "website": "https://aws.amazon.com",
  "source": "https://ip-ranges.amazonaws.com/ip-ranges.json",
  "docs": "https://docs.aws.amazon.com/vpc/latest/userguide/aws-ip-ranges.html",
  "last_changed": "2026-12-04",
  "counts": { "ipv4": 8007, "ipv6": 3538, "ipv4_addresses": 102113963 },
  "ranges": [
    { "cidr": "3.5.140.0/22", "ip_version": 4, "services": ["AMAZON", "S3"], "regions": ["ap-northeast-2"] }
  ]
}
```

In `all/all.json` each range also has `"provider"`. `ipv4_addresses` counts each address once, even where ranges overlap.

## ⚡ Quick start

```bash
P=https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers
ALL=https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/all

# All AWS IPv4 ranges
curl -s $P/aws/aws-ipv4.txt

# Cloudflare, IPv4 and IPv6
curl -s $P/cloudflare/cloudflare.txt

# Every provider combined
curl -s $ALL/all-ipv4.txt

# Every CDN, merged into the fewest CIDRs
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/categories/cdn/cdn-merged.txt

# All Azure ranges in "eastus" (needs jq)
curl -s $P/azure/azure.json | jq -r '.ranges[] | select(.regions | index("eastus")) | .cidr'

# All AWS S3 ranges
curl -s $P/aws/aws.json | jq -r '.ranges[] | select(.services | index("S3")) | .cidr'
```

## 🧱 Firewall recipes

Each recipe builds on the plain `.txt` files, so it works for any provider. Replace `cloudflare` with any provider ID. For big lists use the `-merged.txt` file: same addresses, far fewer rules. Every provider's page also has its own ready-to-copy commands.

<details open>
<summary><strong>nginx: only allow Cloudflare to reach your origin</strong></summary>

```bash
curl -s $P/cloudflare/cloudflare.txt | sed 's/.*/allow &;/' > /etc/nginx/cloudflare-allow.conf
```

```nginx
server {
    include /etc/nginx/cloudflare-allow.conf;
    deny all;
}
```
</details>

<details>
<summary><strong>nginx: real visitor IPs behind Cloudflare</strong></summary>

```bash
curl -s $P/cloudflare/cloudflare.txt | sed 's/.*/set_real_ip_from &;/' > /etc/nginx/cloudflare-realip.conf
echo 'real_ip_header CF-Connecting-IP;' >> /etc/nginx/cloudflare-realip.conf
```
</details>

<details>
<summary><strong>Apache: allow a provider</strong></summary>

```bash
curl -s $P/cloudflare/cloudflare.txt | sed 's/.*/Require ip &/' > /etc/apache2/cloudflare-allow.conf
```

```apache
<RequireAny>
    Include /etc/apache2/cloudflare-allow.conf
</RequireAny>
```
</details>

<details>
<summary><strong>ipset + iptables: block a whole cloud (e.g. scrapers on cloud VMs)</strong></summary>

```bash
ipset create cloud-v4 hash:net -exist
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/categories/cloud/cloud-merged.txt \
  | grep -v ':' | sed 's/^/add cloud-v4 /' | ipset restore -exist
iptables -I INPUT -p tcp --dport 443 -m set --match-set cloud-v4 src -j DROP
```
</details>

<details>
<summary><strong>ufw: allow GitHub webhooks only</strong></summary>

```bash
curl -s "https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/github/github.json" \
  | jq -r '.ranges[] | select(.services | index("hooks")) | .cidr' \
  | while read -r net; do ufw allow from "$net" to any port 443 proto tcp; done
```
</details>

## 🔎 Look up an IP

Find which provider an IP belongs to, using only `curl` and Python 3:

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/all/all.json | python3 -c '
import json, sys, ipaddress
ip = ipaddress.ip_address(sys.argv[1])
for r in json.load(sys.stdin)["ranges"]:
    if ip in ipaddress.ip_network(r["cidr"]):
        print(r["provider"], r["cidr"], ", ".join(r["services"]), ", ".join(r["regions"]))
' 52.95.110.1
# aws 52.95.110.0/24 AMAZON, ROUTE53 GLOBAL
```

## 🔄 How it stays updated

Every feed is checked **every day** (around 03:17 UTC) and the files here are updated automatically.

- **Checked** moves forward every day: the feed was fetched and verified.
- **Changed** moves only when that provider's ranges actually changed.
- **⚠️** next to a date means the provider's feed failed on the latest check. The last good data is still served until the feed recovers.

Every check validates each range, removes duplicates, and rejects a feed that suddenly loses more than half its ranges, so a broken feed never empties a file.

## 📜 Changelog

Every change is recorded: [CHANGELOG.md](CHANGELOG.md) shows ranges added and removed per provider per day, [changelog.json](changelog.json) has the same with example CIDRs, and each provider page lists its recent changes. Use it to see when a provider grew, or to audit a firewall rule.

## ➕ Request a provider

A provider is added only if it **publishes its own IP list** (JSON, CSV or text) at a stable URL. Ranges guessed from ASNs or collected by third parties are not added.

[Request a provider](https://github.com/ip-ranges/cloud-ip-ranges/issues/new?template=new-provider.yml) with a link to its official feed. Its folder, page, category files and table row then appear automatically.

## ❓ FAQ

**Is every IP in these ranges a server?**
No. Providers list address space they own or use. Some of it may be idle or used by their own services.

**Why don't I see provider X?**
It's only listed if it publishes an official feed. If it does, please send the link.

**Can I block all cloud IPs?**
You can, but it also blocks legitimate traffic: corporate VPNs, monitoring services, APIs and some real users' privacy relays. Block narrowly, or rate-limit instead.

**How fresh is the data?**
Checked every day. Each provider's `last_changed` date shows when its ranges last changed, and the [changelog](CHANGELOG.md) shows what changed.

**Should I use `<provider>.txt` or `<provider>-merged.txt`?**
Both cover exactly the same addresses. Use `.txt` when you want the provider's original ranges (for example to match services or regions), and `-merged.txt` for firewall and web server rules.

**Why does `google` overlap with `google-cloud`?**
Google publishes two lists: everything Google uses (`google`) and the part used by Google Cloud customers (`google-cloud`). Ranges in `google` but not in `google-cloud` are Google's own services.

**What happens if a provider's feed breaks?**
The last good data is kept. A feed that fails, returns nothing, or suddenly loses more than half its ranges is skipped for that day and marked with ⚠️ in the tables above.

## 🤝 Contributing

New providers (with a link to their official feed), bug reports, recipes and docs are all welcome. Please [open an issue](https://github.com/ip-ranges/cloud-ip-ranges/issues/new) first for anything big.

### Contributors

<a href="https://github.com/ip-ranges/cloud-ip-ranges/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=ip-ranges/cloud-ip-ranges" alt="Contributors" />
</a>

## 💖 Sponsors

cloud-ip-ranges is free and always will be. It's part of the [AI Bots DB](https://aibotsdb.com) family, and sponsorships support all of its projects.

| | Who | You get |
|---|---|---|
| ☕ **Individuals** | Any amount, monthly or one-time | Our thanks, a sponsor badge on your GitHub profile, and your name in this README |
| 🚀 **Companies** | Security, hosting, CDN and data teams | Your logo in this README and on [aibotsdb.com](https://aibotsdb.com), with a link to your website |
| 🏛️ **Founding sponsors** | The first companies to back the project | A large logo at the top of this README and the website, and a say in the roadmap |

**[Become a sponsor →](https://aibotsdb.com/sponsors)**

## 🧩 The family

| Project | Job |
|---|---|
| **cloud-ip-ranges** | Know which **cloud** an IP belongs to |
| **[AI Bots DB](https://github.com/ai-bots-db/ai-bots-db)** | Know **which** AI bots visit, and block the ones you don't want |
| **[user-agents.txt](https://github.com/user-agents-txt/user-agents.txt)** | Recognize **every** kind of bot in your traffic |
| **[robots-dot-txt](https://github.com/robots-dot-txt/robots.txt)** | Tell crawlers what they may **visit** |
| **[llms-dot-txt](https://github.com/llms-dot-txt/llms-txt)** | Tell AI assistants what to **read** |
| **[ads.txt](https://github.com/adstxt/ads.txt)** | Declare who may **sell** your ad inventory |
| **[webmanifest](https://github.com/web-manifest/webmanifest)** | Make your site **installable** as an app |

## License

Code: [MIT](LICENSE). Data: [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/), free to use for any purpose.
The IP ranges are published by each provider; this project is not affiliated with any of them.
