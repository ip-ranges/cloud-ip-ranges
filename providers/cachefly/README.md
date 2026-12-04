<!-- Generated automatically every day. Do not edit by hand. -->
# CacheFly IP ranges

CacheFly CDN addresses that fetch content from origin servers.

[← All providers](../../README.md#-providers) · [CDN & edge](../../categories/cdn/) · [Changelog](../../CHANGELOG.md)

## At a glance

| | |
|---|---|
| **Provider** | [CacheFly](https://www.cachefly.com) |
| **Category** | CDN & edge |
| **IPv4 ranges** | 10 |
| **IPv6 ranges** | 0 |
| **IPv4 addresses** | 3,082 (overlaps counted once) |
| **Last checked** | 2026-12-04 |
| **Last changed** | 2026-12-04 |
| **Official source** | https://cachefly.cachefly.net/ips/cdn.txt |
| **Provider docs** | https://cachefly.cachefly.net/ips/cdn.txt |

## Download

| File | Contents | Links |
|---|---|---|
| [`cachefly.txt`](cachefly.txt) | Every range, IPv4 and IPv6, one CIDR per line | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/cachefly/cachefly.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/cachefly/cachefly.txt) |
| [`cachefly-ipv4.txt`](cachefly-ipv4.txt) | IPv4 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/cachefly/cachefly-ipv4.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/cachefly/cachefly-ipv4.txt) |
| [`cachefly-ipv6.txt`](cachefly-ipv6.txt) | IPv6 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/cachefly/cachefly-ipv6.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/cachefly/cachefly-ipv6.txt) |
| [`cachefly-merged.txt`](cachefly-merged.txt) | Fewest CIDRs covering the same addresses: best for firewalls | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/cachefly/cachefly-merged.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/cachefly/cachefly-merged.txt) |
| [`cachefly.json`](cachefly.json) | Every range with IP version, services and regions | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/cachefly/cachefly.json) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/cachefly/cachefly.json) |
| [`cachefly.csv`](cachefly.csv) | The same as CSV | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/cachefly/cachefly.csv) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/cachefly/cachefly.csv) |

These links always point to the latest data.

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/cachefly/cachefly-ipv4.txt
```

## Recent changes

No changes recorded yet.

## Sample

The first 10 of 10 ranges:

| CIDR | IP |
|---|---|
| `8.242.227.248/29` | v4 |
| `45.88.132.0/22` | v4 |
| `66.225.197.0/24` | v4 |
| `82.80.224.190/32` | v4 |
| `167.71.238.159/32` | v4 |
| `167.88.158.0/24` | v4 |
| `195.191.102.0/23` | v4 |
| `204.93.142.0/23` | v4 |
| `204.93.150.0/24` | v4 |
| `205.234.175.0/24` | v4 |

## Use it

**nginx: allow only this provider**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/cachefly/cachefly-merged.txt | sed 's/.*/allow &;/' > /etc/nginx/cachefly-allow.conf
```

```nginx
include /etc/nginx/cachefly-allow.conf;
deny all;
```

**ipset + iptables: block this provider**

```bash
ipset create cachefly-v4 hash:net -exist
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/cachefly/cachefly-ipv4.txt | sed 's/^/add cachefly-v4 /' | ipset restore -exist
iptables -I INPUT -m set --match-set cachefly-v4 src -j DROP
```

**ufw: allow this provider on port 443**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/cachefly/cachefly-merged.txt | while read -r net; do ufw allow from "$net" to any port 443 proto tcp; done
```

---

Data comes only from the provider's official feed and is checked daily. Providers can change their ranges at any time. This project is not affiliated with CacheFly.
