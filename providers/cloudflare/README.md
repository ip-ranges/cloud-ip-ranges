<!-- Generated automatically every day. Do not edit by hand. -->
# Cloudflare IP ranges

Cloudflare's edge network. Traffic proxied through Cloudflare reaches your origin from these ranges.

[← All providers](../../README.md#-providers) · [CDN & edge](../../categories/cdn/) · [Changelog](../../CHANGELOG.md)

## At a glance

| | |
|---|---|
| **Provider** | [Cloudflare](https://www.cloudflare.com) |
| **Category** | CDN & edge |
| **IPv4 ranges** | 15 |
| **IPv6 ranges** | 7 |
| **IPv4 addresses** | 1,524,736 (overlaps counted once) |
| **Last checked** | 2026-12-04 |
| **Last changed** | 2026-12-04 |
| **Official source** | https://www.cloudflare.com/ips/ |
| **Provider docs** | https://www.cloudflare.com/ips/ |

## Download

| File | Contents | Links |
|---|---|---|
| [`cloudflare.txt`](cloudflare.txt) | Every range, IPv4 and IPv6, one CIDR per line | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/cloudflare/cloudflare.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/cloudflare/cloudflare.txt) |
| [`cloudflare-ipv4.txt`](cloudflare-ipv4.txt) | IPv4 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/cloudflare/cloudflare-ipv4.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/cloudflare/cloudflare-ipv4.txt) |
| [`cloudflare-ipv6.txt`](cloudflare-ipv6.txt) | IPv6 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/cloudflare/cloudflare-ipv6.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/cloudflare/cloudflare-ipv6.txt) |
| [`cloudflare-merged.txt`](cloudflare-merged.txt) | Fewest CIDRs covering the same addresses: best for firewalls | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/cloudflare/cloudflare-merged.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/cloudflare/cloudflare-merged.txt) |
| [`cloudflare.json`](cloudflare.json) | Every range with IP version, services and regions | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/cloudflare/cloudflare.json) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/cloudflare/cloudflare.json) |
| [`cloudflare.csv`](cloudflare.csv) | The same as CSV | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/cloudflare/cloudflare.csv) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/cloudflare/cloudflare.csv) |

These links always point to the latest data.

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/cloudflare/cloudflare-ipv4.txt
```

## Recent changes

No changes recorded yet.

## Sample

The first 10 of 22 ranges:

| CIDR | IP |
|---|---|
| `103.21.244.0/22` | v4 |
| `103.22.200.0/22` | v4 |
| `103.31.4.0/22` | v4 |
| `104.16.0.0/13` | v4 |
| `104.24.0.0/14` | v4 |
| `108.162.192.0/18` | v4 |
| `131.0.72.0/22` | v4 |
| `141.101.64.0/18` | v4 |
| `162.158.0.0/15` | v4 |
| `172.64.0.0/13` | v4 |

## Use it

**nginx: allow only this provider**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/cloudflare/cloudflare-merged.txt | sed 's/.*/allow &;/' > /etc/nginx/cloudflare-allow.conf
```

```nginx
include /etc/nginx/cloudflare-allow.conf;
deny all;
```

**ipset + iptables: block this provider**

```bash
ipset create cloudflare-v4 hash:net -exist
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/cloudflare/cloudflare-ipv4.txt | sed 's/^/add cloudflare-v4 /' | ipset restore -exist
iptables -I INPUT -m set --match-set cloudflare-v4 src -j DROP
```

**ufw: allow this provider on port 443**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/cloudflare/cloudflare-merged.txt | while read -r net; do ufw allow from "$net" to any port 443 proto tcp; done
```

---

Data comes only from the provider's official feed and is checked daily. Providers can change their ranges at any time. This project is not affiliated with Cloudflare.
