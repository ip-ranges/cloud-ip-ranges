<!-- Generated automatically every day. Do not edit by hand. -->
# Gcore IP ranges

Gcore CDN edge addresses, from the public IP list in the Gcore API.

[← All providers](../../README.md#-providers) · [CDN & edge](../../categories/cdn/) · [Changelog](../../CHANGELOG.md)

## At a glance

| | |
|---|---|
| **Provider** | [Gcore](https://gcore.com) |
| **Category** | CDN & edge |
| **IPv4 ranges** | 972 |
| **IPv6 ranges** | 831 |
| **IPv4 addresses** | 972 (overlaps counted once) |
| **Last checked** | 2026-12-04 |
| **Last changed** | 2026-12-04 |
| **Official source** | https://api.gcore.com/cdn/public-ip-list |
| **Provider docs** | https://api.gcore.com/docs/cdn |

## Download

| File | Contents | Links |
|---|---|---|
| [`gcore.txt`](gcore.txt) | Every range, IPv4 and IPv6, one CIDR per line | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/gcore/gcore.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/gcore/gcore.txt) |
| [`gcore-ipv4.txt`](gcore-ipv4.txt) | IPv4 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/gcore/gcore-ipv4.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/gcore/gcore-ipv4.txt) |
| [`gcore-ipv6.txt`](gcore-ipv6.txt) | IPv6 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/gcore/gcore-ipv6.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/gcore/gcore-ipv6.txt) |
| [`gcore-merged.txt`](gcore-merged.txt) | Fewest CIDRs covering the same addresses: best for firewalls | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/gcore/gcore-merged.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/gcore/gcore-merged.txt) |
| [`gcore.json`](gcore.json) | Every range with IP version, services and regions | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/gcore/gcore.json) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/gcore/gcore.json) |
| [`gcore.csv`](gcore.csv) | The same as CSV | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/gcore/gcore.csv) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/gcore/gcore.csv) |

These links always point to the latest data.

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/gcore/gcore-ipv4.txt
```

## Recent changes

No changes recorded yet.

## Sample

The first 10 of 1,803 ranges:

| CIDR | IP |
|---|---|
| `1.37.77.98/32` | v4 |
| `2.78.47.38/32` | v4 |
| `5.1.107.249/32` | v4 |
| `5.8.92.4/32` | v4 |
| `5.8.92.5/32` | v4 |
| `5.8.92.6/32` | v4 |
| `5.8.92.7/32` | v4 |
| `5.8.92.8/32` | v4 |
| `5.101.217.4/32` | v4 |
| `5.101.217.5/32` | v4 |

## Use it

**nginx: allow only this provider**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/gcore/gcore-merged.txt | sed 's/.*/allow &;/' > /etc/nginx/gcore-allow.conf
```

```nginx
include /etc/nginx/gcore-allow.conf;
deny all;
```

**ipset + iptables: block this provider**

```bash
ipset create gcore-v4 hash:net -exist
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/gcore/gcore-ipv4.txt | sed 's/^/add gcore-v4 /' | ipset restore -exist
iptables -I INPUT -m set --match-set gcore-v4 src -j DROP
```

**ufw: allow this provider on port 443**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/gcore/gcore-merged.txt | while read -r net; do ufw allow from "$net" to any port 443 proto tcp; done
```

---

Data comes only from the provider's official feed and is checked daily. Providers can change their ranges at any time. This project is not affiliated with Gcore.
