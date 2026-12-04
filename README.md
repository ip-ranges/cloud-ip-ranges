<div align="center">

# cloud-ip-ranges

### Official IP ranges of every major cloud provider, in one place

AWS, Google Cloud, Azure, Cloudflare, Oracle, DigitalOcean, Fastly, GitHub and more,<br>
collected from each provider's **own official feed**, normalized, and updated automatically.

[![License: MIT](https://img.shields.io/badge/code-MIT-green.svg)](LICENSE)
[![Data: CC0](https://img.shields.io/badge/data-CC0-blue.svg)](LICENSE)
![Status: in development](https://img.shields.io/badge/status-in%20development-orange.svg)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](#-contributing)

**IPv4** · **IPv6** · **JSON** · **TXT** · **CSV** · **firewall-ready** · **official sources only**

[Providers](#-providers) · [Formats](#-formats) · [Use cases](#-use-cases) · [Contribute](#-contributing) · [Sponsor](#-sponsors)

⭐ **Star this repo** to follow progress &nbsp;·&nbsp; 🐞 **[Found a problem?](https://github.com/ip-ranges/cloud-ip-ranges/issues/new)** &nbsp;·&nbsp; 💖 **[Sponsor the project](#-sponsors)**

</div>

---

> 🚧 **In development.** The data files and update workflow are being built. Star or watch the repo to know when the first release is out.

## 💡 What is this?

Cloud providers publish the IP address ranges their services use, but each in a different place and format. **cloud-ip-ranges** collects them into one consistent dataset so you can:

- tell whether an IP address belongs to a cloud provider, and which one,
- allow or block cloud traffic in a firewall, WAF or CDN,
- spot bots and scrapers running on cloud servers,
- enrich logs and analytics with the provider, service and region.

Every range comes from the **provider's own published feed**. Nothing is guessed, scraped from third parties or bought.

## ☁️ Providers

| Provider | Official source |
|---|---|
| Amazon Web Services (AWS) | https://ip-ranges.amazonaws.com/ip-ranges.json |
| Google Cloud | https://www.gstatic.com/ipranges/cloud.json |
| Microsoft Azure | Azure IP Ranges and Service Tags (weekly JSON, Microsoft Download Center) |
| Cloudflare | https://www.cloudflare.com/ips-v4 · https://www.cloudflare.com/ips-v6 |
| Oracle Cloud | https://docs.oracle.com/en-us/iaas/tools/public_ip_ranges.json |
| DigitalOcean | https://digitalocean.com/geo/google.csv |
| Fastly | https://api.fastly.com/public-ip-list |
| GitHub | https://api.github.com/meta |

More providers are planned. [Suggest one](https://github.com/ip-ranges/cloud-ip-ranges/issues/new) with a link to its official feed.

## 📦 Formats

Planned output for every provider, and for all providers combined:

| Format | Example use |
|---|---|
| `json` | Apps and scripts: each range with provider, service, region and IP version |
| `txt` | One CIDR per line, for any tool |
| `csv` | Spreadsheets and databases |
| nginx / Apache | `allow` / `deny` and `geo` blocks |
| iptables / nftables / ipset | Server firewalls |

Planned JSON shape:

```json
{
  "cidr": "52.95.110.0/24",
  "ip_version": 4,
  "provider": "aws",
  "service": "EC2",
  "region": "us-east-1",
  "source": "https://ip-ranges.amazonaws.com/ip-ranges.json"
}
```

## 🎯 Use cases

| You want to | How |
|---|---|
| Know if a visitor is on a cloud server | Match the IP against the combined list |
| Block scrapers that run on cloud VMs | Load the TXT or firewall file into your WAF |
| Allow only Cloudflare to reach your origin server | Use the Cloudflare list in nginx or your firewall |
| Allow a provider's webhooks (e.g. GitHub) | Use that provider's list |
| Add provider and region to logs | Look up each IP in the JSON |

## 🗺️ Roadmap

- [ ] Fetch scripts for each provider
- [ ] Normalized JSON, TXT and CSV output
- [ ] Daily updates with GitHub Actions
- [ ] Firewall and web server formats
- [ ] IPv4 / IPv6 split files and merged (aggregated) CIDRs
- [ ] Change history: which ranges were added or removed each day

## 🤝 Contributing

New providers (with a link to their official feed), format requests, bug reports and docs are all welcome. Please [open an issue](https://github.com/ip-ranges/cloud-ip-ranges/issues/new) first for anything big.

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
