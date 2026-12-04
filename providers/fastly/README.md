<!-- Generated automatically every day. Do not edit by hand. -->
# Fastly IP ranges

Fastly's edge cloud and CDN. Requests to your origin through Fastly come from these ranges.

[← All providers](../../README.md#-providers) · [CDN & edge](../../categories/cdn/) · [Changelog](../../CHANGELOG.md)

## At a glance

| | |
|---|---|
| **Provider** | [Fastly](https://www.fastly.com) |
| **Category** | CDN & edge |
| **IPv4 ranges** | 21 |
| **IPv6 ranges** | 3 |
| **IPv4 addresses** | 353,280 (overlaps counted once) |
| **Last checked** | 2026-12-04 |
| **Last changed** | 2026-12-04 |
| **Official source** | https://api.fastly.com/public-ip-list |
| **Provider docs** | https://www.fastly.com/documentation/reference/api/utils/public-ip-list/ |

## Download

| File | Contents | Links |
|---|---|---|
| [`fastly.txt`](fastly.txt) | Every range, IPv4 and IPv6, one CIDR per line | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/fastly/fastly.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/fastly/fastly.txt) |
| [`fastly-ipv4.txt`](fastly-ipv4.txt) | IPv4 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/fastly/fastly-ipv4.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/fastly/fastly-ipv4.txt) |
| [`fastly-ipv6.txt`](fastly-ipv6.txt) | IPv6 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/fastly/fastly-ipv6.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/fastly/fastly-ipv6.txt) |
| [`fastly-merged.txt`](fastly-merged.txt) | Fewest CIDRs covering the same addresses: best for firewalls | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/fastly/fastly-merged.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/fastly/fastly-merged.txt) |
| [`fastly.json`](fastly.json) | Every range with IP version, services and regions | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/fastly/fastly.json) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/fastly/fastly.json) |
| [`fastly.csv`](fastly.csv) | The same as CSV | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/fastly/fastly.csv) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/fastly/fastly.csv) |

These links always point to the latest data.

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/fastly/fastly-ipv4.txt
```

## Recent changes

No changes recorded yet.

## Sample

The first 10 of 24 ranges:

| CIDR | IP |
|---|---|
| `23.235.32.0/20` | v4 |
| `43.249.72.0/22` | v4 |
| `90.98.0.0/17` | v4 |
| `90.98.128.0/18` | v4 |
| `103.244.50.0/24` | v4 |
| `103.245.222.0/23` | v4 |
| `103.245.224.0/24` | v4 |
| `104.156.80.0/20` | v4 |
| `140.248.64.0/18` | v4 |
| `140.248.128.0/17` | v4 |

## Use it

**nginx: allow only this provider**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/fastly/fastly-merged.txt | sed 's/.*/allow &;/' > /etc/nginx/fastly-allow.conf
```

```nginx
include /etc/nginx/fastly-allow.conf;
deny all;
```

**ipset + iptables: block this provider**

```bash
ipset create fastly-v4 hash:net -exist
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/fastly/fastly-ipv4.txt | sed 's/^/add fastly-v4 /' | ipset restore -exist
iptables -I INPUT -m set --match-set fastly-v4 src -j DROP
```

**ufw: allow this provider on port 443**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/fastly/fastly-merged.txt | while read -r net; do ufw allow from "$net" to any port 443 proto tcp; done
```

---

Data comes only from the provider's official feed and is checked daily. Providers can change their ranges at any time. This project is not affiliated with Fastly.
