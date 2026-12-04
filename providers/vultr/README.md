<!-- Generated automatically every day. Do not edit by hand. -->
# Vultr IP ranges

Vultr cloud compute ranges, from Vultr's official geofeed (published under its parent company, Constant).

[← All providers](../../README.md#-providers) · [Hosting & VPS](../../categories/hosting/) · [Changelog](../../CHANGELOG.md)

## At a glance

| | |
|---|---|
| **Provider** | [Vultr](https://www.vultr.com) |
| **Category** | Hosting & VPS |
| **IPv4 ranges** | 444 |
| **IPv6 ranges** | 52 |
| **IPv4 addresses** | 1,054,464 (overlaps counted once) |
| **Regions** | 35 |
| **Last checked** | 2026-12-04 |
| **Last changed** | 2026-12-04 |
| **Official source** | https://geofeed.constant.com/?json |
| **Provider docs** | https://geofeed.constant.com/ |

## Download

| File | Contents | Links |
|---|---|---|
| [`vultr.txt`](vultr.txt) | Every range, IPv4 and IPv6, one CIDR per line | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/vultr/vultr.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/vultr/vultr.txt) |
| [`vultr-ipv4.txt`](vultr-ipv4.txt) | IPv4 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/vultr/vultr-ipv4.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/vultr/vultr-ipv4.txt) |
| [`vultr-ipv6.txt`](vultr-ipv6.txt) | IPv6 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/vultr/vultr-ipv6.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/vultr/vultr-ipv6.txt) |
| [`vultr-merged.txt`](vultr-merged.txt) | Fewest CIDRs covering the same addresses: best for firewalls | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/vultr/vultr-merged.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/vultr/vultr-merged.txt) |
| [`vultr.json`](vultr.json) | Every range with IP version, services and regions | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/vultr/vultr.json) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/vultr/vultr.json) |
| [`vultr.csv`](vultr.csv) | The same as CSV | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/vultr/vultr.csv) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/vultr/vultr.csv) |

These links always point to the latest data.

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/vultr/vultr-ipv4.txt
```

## Recent changes

No changes recorded yet.

## Top regions

| Region | Ranges |
|---|---:|
| `US-NJ` | 64 |
| `JP-13` | 44 |
| `US-CA` | 39 |
| `US-IL` | 39 |
| `NL-NH` | 33 |
| `DE-HE` | 29 |
| `US-TX` | 29 |
| `US-GA` | 26 |
| `GB-LND` | 25 |
| `US-FL` | 22 |

…and 25 more in [`vultr.json`](vultr.json).

## Sample

The first 10 of 496 ranges:

| CIDR | IP | Regions |
|---|---|---|
| `43.224.32.0/22` | v4 | JP-13 |
| `45.32.0.0/21` | v4 | US-NJ |
| `45.32.8.0/21` | v4 | JP-13 |
| `45.32.16.0/21` | v4 | JP-13 |
| `45.32.24.0/21` | v4 | JP-13 |
| `45.32.32.0/19` | v4 | JP-13 |
| `45.32.64.0/19` | v4 | US-CA |
| `45.32.96.0/19` | v4 | SG-05 |
| `45.32.128.0/20` | v4 | US-CA |
| `45.32.144.0/21` | v4 | FR-93 |

## Use it

**nginx: allow only this provider**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/vultr/vultr-merged.txt | sed 's/.*/allow &;/' > /etc/nginx/vultr-allow.conf
```

```nginx
include /etc/nginx/vultr-allow.conf;
deny all;
```

**ipset + iptables: block this provider**

```bash
ipset create vultr-v4 hash:net -exist
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/vultr/vultr-ipv4.txt | sed 's/^/add vultr-v4 /' | ipset restore -exist
iptables -I INPUT -m set --match-set vultr-v4 src -j DROP
```

**ufw: allow this provider on port 443**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/vultr/vultr-merged.txt | while read -r net; do ufw allow from "$net" to any port 443 proto tcp; done
```

**jq: only one region**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/vultr/vultr.json | jq -r '.ranges[] | select(.regions | index("US-NJ")) | .cidr'
```

---

Data comes only from the provider's official feed and is checked daily. Providers can change their ranges at any time. This project is not affiliated with Vultr.
