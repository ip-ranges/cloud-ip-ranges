<!-- Generated automatically every day. Do not edit by hand. -->
# Bunny.net IP ranges

Bunny.net (BunnyCDN) edge server addresses. Requests to your origin through Bunny come from these IPs.

[← All providers](../../README.md#-providers) · [CDN & edge](../../categories/cdn/) · [Changelog](../../CHANGELOG.md)

## At a glance

| | |
|---|---|
| **Provider** | [Bunny.net](https://bunny.net) |
| **Category** | CDN & edge |
| **IPv4 ranges** | 607 |
| **IPv6 ranges** | 350 |
| **IPv4 addresses** | 607 (overlaps counted once) |
| **Last checked** | 2026-12-04 |
| **Last changed** | 2026-12-04 |
| **Official source** | https://bunnycdn.com/api/system/edgeserverlist |
| **Provider docs** | https://support.bunny.net/hc/en-us/articles/115003578911-How-to-detect-when-BunnyCDN-PoP-servers-are-accessing-your-backend |

## Download

| File | Contents | Links |
|---|---|---|
| [`bunny.txt`](bunny.txt) | Every range, IPv4 and IPv6, one CIDR per line | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/bunny/bunny.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/bunny/bunny.txt) |
| [`bunny-ipv4.txt`](bunny-ipv4.txt) | IPv4 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/bunny/bunny-ipv4.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/bunny/bunny-ipv4.txt) |
| [`bunny-ipv6.txt`](bunny-ipv6.txt) | IPv6 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/bunny/bunny-ipv6.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/bunny/bunny-ipv6.txt) |
| [`bunny-merged.txt`](bunny-merged.txt) | Fewest CIDRs covering the same addresses: best for firewalls | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/bunny/bunny-merged.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/bunny/bunny-merged.txt) |
| [`bunny.json`](bunny.json) | Every range with IP version, services and regions | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/bunny/bunny.json) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/bunny/bunny.json) |
| [`bunny.csv`](bunny.csv) | The same as CSV | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/bunny/bunny.csv) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/bunny/bunny.csv) |

These links always point to the latest data.

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/bunny/bunny-ipv4.txt
```

## Recent changes

No changes recorded yet.

## Sample

The first 10 of 957 ranges:

| CIDR | IP |
|---|---|
| `5.9.71.119/32` | v4 |
| `5.9.98.45/32` | v4 |
| `5.9.99.73/32` | v4 |
| `5.9.144.178/32` | v4 |
| `23.251.127.2/32` | v4 |
| `23.251.127.6/32` | v4 |
| `23.251.127.10/32` | v4 |
| `23.251.127.14/32` | v4 |
| `23.251.127.18/32` | v4 |
| `23.251.127.22/32` | v4 |

## Use it

**nginx: allow only this provider**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/bunny/bunny-merged.txt | sed 's/.*/allow &;/' > /etc/nginx/bunny-allow.conf
```

```nginx
include /etc/nginx/bunny-allow.conf;
deny all;
```

**ipset + iptables: block this provider**

```bash
ipset create bunny-v4 hash:net -exist
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/bunny/bunny-ipv4.txt | sed 's/^/add bunny-v4 /' | ipset restore -exist
iptables -I INPUT -m set --match-set bunny-v4 src -j DROP
```

**ufw: allow this provider on port 443**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/bunny/bunny-merged.txt | while read -r net; do ufw allow from "$net" to any port 443 proto tcp; done
```

---

Data comes only from the provider's official feed and is checked daily. Providers can change their ranges at any time. This project is not affiliated with Bunny.net.
