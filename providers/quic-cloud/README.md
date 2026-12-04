<!-- Generated automatically every day. Do not edit by hand. -->
# QUIC.cloud IP ranges

QUIC.cloud CDN node addresses (the CDN behind LiteSpeed Cache for WordPress).

[← All providers](../../README.md#-providers) · [CDN & edge](../../categories/cdn/) · [Changelog](../../CHANGELOG.md)

## At a glance

| | |
|---|---|
| **Provider** | [QUIC.cloud](https://www.quic.cloud) |
| **Category** | CDN & edge |
| **IPv4 ranges** | 151 |
| **IPv6 ranges** | 0 |
| **IPv4 addresses** | 151 (overlaps counted once) |
| **Last checked** | 2026-12-04 |
| **Last changed** | 2026-12-04 |
| **Official source** | https://www.quic.cloud/ips?json |
| **Provider docs** | https://docs.quic.cloud/ |

## Download

| File | Contents | Links |
|---|---|---|
| [`quic-cloud.txt`](quic-cloud.txt) | Every range, IPv4 and IPv6, one CIDR per line | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/quic-cloud/quic-cloud.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/quic-cloud/quic-cloud.txt) |
| [`quic-cloud-ipv4.txt`](quic-cloud-ipv4.txt) | IPv4 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/quic-cloud/quic-cloud-ipv4.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/quic-cloud/quic-cloud-ipv4.txt) |
| [`quic-cloud-ipv6.txt`](quic-cloud-ipv6.txt) | IPv6 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/quic-cloud/quic-cloud-ipv6.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/quic-cloud/quic-cloud-ipv6.txt) |
| [`quic-cloud-merged.txt`](quic-cloud-merged.txt) | Fewest CIDRs covering the same addresses: best for firewalls | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/quic-cloud/quic-cloud-merged.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/quic-cloud/quic-cloud-merged.txt) |
| [`quic-cloud.json`](quic-cloud.json) | Every range with IP version, services and regions | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/quic-cloud/quic-cloud.json) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/quic-cloud/quic-cloud.json) |
| [`quic-cloud.csv`](quic-cloud.csv) | The same as CSV | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/quic-cloud/quic-cloud.csv) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/quic-cloud/quic-cloud.csv) |

These links always point to the latest data.

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/quic-cloud/quic-cloud-ipv4.txt
```

## Recent changes

No changes recorded yet.

## Sample

The first 10 of 151 ranges:

| CIDR | IP |
|---|---|
| `5.134.119.103/32` | v4 |
| `15.204.231.24/32` | v4 |
| `15.235.180.91/32` | v4 |
| `15.235.181.227/32` | v4 |
| `18.192.146.200/32` | v4 |
| `23.95.72.16/32` | v4 |
| `23.160.56.125/32` | v4 |
| `31.22.115.186/32` | v4 |
| `31.40.212.152/32` | v4 |
| `31.131.4.244/32` | v4 |

## Use it

**nginx: allow only this provider**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/quic-cloud/quic-cloud-merged.txt | sed 's/.*/allow &;/' > /etc/nginx/quic-cloud-allow.conf
```

```nginx
include /etc/nginx/quic-cloud-allow.conf;
deny all;
```

**ipset + iptables: block this provider**

```bash
ipset create quic-cloud-v4 hash:net -exist
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/quic-cloud/quic-cloud-ipv4.txt | sed 's/^/add quic-cloud-v4 /' | ipset restore -exist
iptables -I INPUT -m set --match-set quic-cloud-v4 src -j DROP
```

**ufw: allow this provider on port 443**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/quic-cloud/quic-cloud-merged.txt | while read -r net; do ufw allow from "$net" to any port 443 proto tcp; done
```

---

Data comes only from the provider's official feed and is checked daily. Providers can change their ranges at any time. This project is not affiliated with QUIC.cloud.
