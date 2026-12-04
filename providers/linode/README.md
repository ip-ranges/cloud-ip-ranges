<!-- Generated automatically every day. Do not edit by hand. -->
# Linode (Akamai Cloud) IP ranges

Linode (now Akamai Cloud) compute ranges, from Linode's official geofeed.

[← All providers](../../README.md#-providers) · [Hosting & VPS](../../categories/hosting/) · [Changelog](../../CHANGELOG.md)

## At a glance

| | |
|---|---|
| **Provider** | [Linode (Akamai Cloud)](https://www.linode.com) |
| **Category** | Hosting & VPS |
| **IPv4 ranges** | 5,413 |
| **IPv6 ranges** | 98 |
| **IPv4 addresses** | 1,393,664 (overlaps counted once) |
| **Regions** | 38 |
| **Last checked** | 2026-12-04 |
| **Last changed** | 2026-12-04 |
| **Official source** | https://geoip.linode.com/ |
| **Provider docs** | https://www.linode.com/docs/ |

## Download

| File | Contents | Links |
|---|---|---|
| [`linode.txt`](linode.txt) | Every range, IPv4 and IPv6, one CIDR per line | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/linode/linode.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/linode/linode.txt) |
| [`linode-ipv4.txt`](linode-ipv4.txt) | IPv4 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/linode/linode-ipv4.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/linode/linode-ipv4.txt) |
| [`linode-ipv6.txt`](linode-ipv6.txt) | IPv6 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/linode/linode-ipv6.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/linode/linode-ipv6.txt) |
| [`linode-merged.txt`](linode-merged.txt) | Fewest CIDRs covering the same addresses: best for firewalls | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/linode/linode-merged.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/linode/linode-merged.txt) |
| [`linode.json`](linode.json) | Every range with IP version, services and regions | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/linode/linode.json) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/linode/linode.json) |
| [`linode.csv`](linode.csv) | The same as CSV | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/linode/linode.csv) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/linode/linode.csv) |

These links always point to the latest data.

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/linode/linode-ipv4.txt
```

## Recent changes

No changes recorded yet.

## Top regions

| Region | Ranges |
|---|---:|
| `DE-HE` | 461 |
| `US-CA` | 457 |
| `GB-ENG` | 426 |
| `US-NJ` | 395 |
| `US-TX` | 368 |
| `JP-13` | 317 |
| `US-VA` | 286 |
| `US-GA` | 265 |
| `US-IL` | 265 |
| `SG-04` | 250 |

…and 28 more in [`linode.json`](linode.json).

## Sample

The first 10 of 5,511 ranges:

| CIDR | IP | Regions |
|---|---|---|
| `23.92.16.0/24` | v4 | US-NJ |
| `23.92.17.0/24` | v4 | US-NJ |
| `23.92.18.0/24` | v4 | US-NJ |
| `23.92.19.0/24` | v4 | US-NJ |
| `23.92.20.0/24` | v4 | US-NJ |
| `23.92.21.0/24` | v4 | US-NJ |
| `23.92.22.0/24` | v4 | US-NJ |
| `23.92.23.0/24` | v4 | US-NJ |
| `23.92.24.0/24` | v4 | US-CA |
| `23.92.25.0/24` | v4 | US-CA |

## Use it

**nginx: allow only this provider**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/linode/linode-merged.txt | sed 's/.*/allow &;/' > /etc/nginx/linode-allow.conf
```

```nginx
include /etc/nginx/linode-allow.conf;
deny all;
```

**ipset + iptables: block this provider**

```bash
ipset create linode-v4 hash:net -exist
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/linode/linode-ipv4.txt | sed 's/^/add linode-v4 /' | ipset restore -exist
iptables -I INPUT -m set --match-set linode-v4 src -j DROP
```

**ufw: allow this provider on port 443**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/linode/linode-merged.txt | while read -r net; do ufw allow from "$net" to any port 443 proto tcp; done
```

**jq: only one region**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/linode/linode.json | jq -r '.ranges[] | select(.regions | index("DE-HE")) | .cidr'
```

---

Data comes only from the provider's official feed and is checked daily. Providers can change their ranges at any time. This project is not affiliated with Linode (Akamai Cloud).
