<!-- Generated automatically every day. Do not edit by hand. -->
# Google (all services) IP ranges

Every IP range Google uses for its own services and for Google Cloud customers. To get Google's own services only, subtract google-cloud.

[← All providers](../../README.md#-providers) · [SaaS & services](../../categories/saas/) · [Changelog](../../CHANGELOG.md)

## At a glance

| | |
|---|---|
| **Provider** | [Google (all services)](https://www.google.com) |
| **Category** | SaaS & services |
| **IPv4 ranges** | 132 |
| **IPv6 ranges** | 16 |
| **IPv4 addresses** | 24,235,776 (overlaps counted once) |
| **Last checked** | 2026-12-04 |
| **Last changed** | 2026-12-04 |
| **Official source** | https://www.gstatic.com/ipranges/goog.json |
| **Provider docs** | https://support.google.com/a/answer/10026322 |

## Download

| File | Contents | Links |
|---|---|---|
| [`google.txt`](google.txt) | Every range, IPv4 and IPv6, one CIDR per line | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/google/google.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/google/google.txt) |
| [`google-ipv4.txt`](google-ipv4.txt) | IPv4 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/google/google-ipv4.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/google/google-ipv4.txt) |
| [`google-ipv6.txt`](google-ipv6.txt) | IPv6 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/google/google-ipv6.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/google/google-ipv6.txt) |
| [`google-merged.txt`](google-merged.txt) | Fewest CIDRs covering the same addresses: best for firewalls | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/google/google-merged.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/google/google-merged.txt) |
| [`google.json`](google.json) | Every range with IP version, services and regions | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/google/google.json) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/google/google.json) |
| [`google.csv`](google.csv) | The same as CSV | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/google/google.csv) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/google/google.csv) |

These links always point to the latest data.

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/google/google-ipv4.txt
```

## Recent changes

No changes recorded yet.

## Sample

The first 10 of 148 ranges:

| CIDR | IP |
|---|---|
| `8.8.4.0/24` | v4 |
| `8.8.8.0/24` | v4 |
| `8.34.208.0/20` | v4 |
| `8.35.192.0/20` | v4 |
| `8.228.0.0/14` | v4 |
| `8.232.0.0/14` | v4 |
| `8.236.0.0/15` | v4 |
| `23.236.48.0/20` | v4 |
| `23.251.128.0/19` | v4 |
| `34.0.0.0/15` | v4 |

## Use it

**nginx: allow only this provider**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/google/google-merged.txt | sed 's/.*/allow &;/' > /etc/nginx/google-allow.conf
```

```nginx
include /etc/nginx/google-allow.conf;
deny all;
```

**ipset + iptables: block this provider**

```bash
ipset create google-v4 hash:net -exist
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/google/google-ipv4.txt | sed 's/^/add google-v4 /' | ipset restore -exist
iptables -I INPUT -m set --match-set google-v4 src -j DROP
```

**ufw: allow this provider on port 443**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/google/google-merged.txt | while read -r net; do ufw allow from "$net" to any port 443 proto tcp; done
```

---

Data comes only from the provider's official feed and is checked daily. Providers can change their ranges at any time. This project is not affiliated with Google (all services).
