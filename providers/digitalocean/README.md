<!-- Generated automatically every day. Do not edit by hand. -->
# DigitalOcean IP ranges

DigitalOcean Droplets, App Platform and other services, from DigitalOcean's official geofeed.

[← All providers](../../README.md#-providers) · [Hosting & VPS](../../categories/hosting/) · [Changelog](../../CHANGELOG.md)

## At a glance

| | |
|---|---|
| **Provider** | [DigitalOcean](https://www.digitalocean.com) |
| **Category** | Hosting & VPS |
| **IPv4 ranges** | 1,096 |
| **IPv6 ranges** | 149 |
| **IPv4 addresses** | 3,160,832 (overlaps counted once) |
| **Regions** | 14 |
| **Last checked** | 2026-12-04 |
| **Last changed** | 2026-12-04 |
| **Official source** | https://digitalocean.com/geo/google.csv |
| **Provider docs** | https://docs.digitalocean.com/products/networking/ |

## Download

| File | Contents | Links |
|---|---|---|
| [`digitalocean.txt`](digitalocean.txt) | Every range, IPv4 and IPv6, one CIDR per line | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/digitalocean/digitalocean.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/digitalocean/digitalocean.txt) |
| [`digitalocean-ipv4.txt`](digitalocean-ipv4.txt) | IPv4 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/digitalocean/digitalocean-ipv4.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/digitalocean/digitalocean-ipv4.txt) |
| [`digitalocean-ipv6.txt`](digitalocean-ipv6.txt) | IPv6 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/digitalocean/digitalocean-ipv6.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/digitalocean/digitalocean-ipv6.txt) |
| [`digitalocean-merged.txt`](digitalocean-merged.txt) | Fewest CIDRs covering the same addresses: best for firewalls | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/digitalocean/digitalocean-merged.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/digitalocean/digitalocean-merged.txt) |
| [`digitalocean.json`](digitalocean.json) | Every range with IP version, services and regions | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/digitalocean/digitalocean.json) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/digitalocean/digitalocean.json) |
| [`digitalocean.csv`](digitalocean.csv) | The same as CSV | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/digitalocean/digitalocean.csv) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/digitalocean/digitalocean.csv) |

These links always point to the latest data.

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/digitalocean/digitalocean-ipv4.txt
```

## Recent changes

No changes recorded yet.

## Top regions

| Region | Ranges |
|---|---:|
| `US-NJ` | 349 |
| `US-CA` | 284 |
| `NL-NH` | 225 |
| `DE-HE` | 113 |
| `SG-05` | 92 |
| `GB-SLG` | 67 |
| `IN-KA` | 44 |
| `CA-ON` | 33 |
| `AU-NSW` | 13 |
| `US-GA` | 7 |

…and 4 more in [`digitalocean.json`](digitalocean.json).

## Sample

The first 10 of 1,245 ranges:

| CIDR | IP | Regions |
|---|---|---|
| `5.101.96.0/21` | v4 | NL-NH |
| `5.101.104.0/22` | v4 | NL-NH |
| `24.144.64.0/22` | v4 | US-NJ |
| `24.144.68.0/22` | v4 | US-CA |
| `24.144.74.0/23` | v4 | NL-NH |
| `24.144.76.0/22` | v4 | NL-NH |
| `24.144.80.0/20` | v4 | US-CA |
| `24.144.96.0/19` | v4 | US-NJ |
| `24.199.64.0/22` | v4 | US-NJ |
| `24.199.68.0/22` | v4 | US-CA |

## Use it

**nginx: allow only this provider**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/digitalocean/digitalocean-merged.txt | sed 's/.*/allow &;/' > /etc/nginx/digitalocean-allow.conf
```

```nginx
include /etc/nginx/digitalocean-allow.conf;
deny all;
```

**ipset + iptables: block this provider**

```bash
ipset create digitalocean-v4 hash:net -exist
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/digitalocean/digitalocean-ipv4.txt | sed 's/^/add digitalocean-v4 /' | ipset restore -exist
iptables -I INPUT -m set --match-set digitalocean-v4 src -j DROP
```

**ufw: allow this provider on port 443**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/digitalocean/digitalocean-merged.txt | while read -r net; do ufw allow from "$net" to any port 443 proto tcp; done
```

**jq: only one region**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/digitalocean/digitalocean.json | jq -r '.ranges[] | select(.regions | index("US-NJ")) | .cidr'
```

---

Data comes only from the provider's official feed and is checked daily. Providers can change their ranges at any time. This project is not affiliated with DigitalOcean.
