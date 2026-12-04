<!-- Generated automatically every day. Do not edit by hand. -->
# Microsoft 365 IP ranges

Microsoft 365 (Exchange Online, SharePoint, Teams and more) addresses from the official Microsoft 365 IP web service.

[← All providers](../../README.md#-providers) · [SaaS & services](../../categories/saas/) · [Changelog](../../CHANGELOG.md)

## At a glance

| | |
|---|---|
| **Provider** | [Microsoft 365](https://www.microsoft.com/microsoft-365) |
| **Category** | SaaS & services |
| **IPv4 ranges** | 33 |
| **IPv6 ranges** | 59 |
| **IPv4 addresses** | 2,510,861 (overlaps counted once) |
| **Services** | 4 |
| **Last checked** | 2026-12-04 |
| **Last changed** | 2026-12-04 |
| **Official source** | https://endpoints.office.com/endpoints/worldwide |
| **Provider docs** | https://learn.microsoft.com/en-us/microsoft-365/enterprise/microsoft-365-ip-web-service |

## Download

| File | Contents | Links |
|---|---|---|
| [`microsoft-365.txt`](microsoft-365.txt) | Every range, IPv4 and IPv6, one CIDR per line | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/microsoft-365/microsoft-365.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/microsoft-365/microsoft-365.txt) |
| [`microsoft-365-ipv4.txt`](microsoft-365-ipv4.txt) | IPv4 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/microsoft-365/microsoft-365-ipv4.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/microsoft-365/microsoft-365-ipv4.txt) |
| [`microsoft-365-ipv6.txt`](microsoft-365-ipv6.txt) | IPv6 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/microsoft-365/microsoft-365-ipv6.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/microsoft-365/microsoft-365-ipv6.txt) |
| [`microsoft-365-merged.txt`](microsoft-365-merged.txt) | Fewest CIDRs covering the same addresses: best for firewalls | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/microsoft-365/microsoft-365-merged.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/microsoft-365/microsoft-365-merged.txt) |
| [`microsoft-365.json`](microsoft-365.json) | Every range with IP version, services and regions | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/microsoft-365/microsoft-365.json) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/microsoft-365/microsoft-365.json) |
| [`microsoft-365.csv`](microsoft-365.csv) | The same as CSV | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/microsoft-365/microsoft-365.csv) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/microsoft-365/microsoft-365.csv) |

These links always point to the latest data.

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/microsoft-365/microsoft-365-ipv4.txt
```

## Recent changes

No changes recorded yet.

## Top services

| Service | Ranges |
|---|---:|
| `Microsoft 365 Common and Office Online` | 40 |
| `Exchange Online` | 33 |
| `SharePoint Online and OneDrive for Business` | 10 |
| `Microsoft Teams` | 9 |

## Sample

The first 10 of 92 ranges:

| CIDR | IP | Services |
|---|---|---|
| `13.107.6.152/31` | v4 | Exchange Online |
| `13.107.6.171/32` | v4 | Microsoft 365 Common and Office Online |
| `13.107.6.192/32` | v4 | Microsoft 365 Common and Office Online |
| `13.107.9.192/32` | v4 | Microsoft 365 Common and Office Online |
| `13.107.18.10/31` | v4 | Exchange Online |
| `13.107.18.15/32` | v4 | Microsoft 365 Common and Office Online |
| `13.107.128.0/22` | v4 | Exchange Online |
| `13.107.136.0/22` | v4 | SharePoint Online and OneDrive for Business |
| `13.107.140.6/32` | v4 | Microsoft 365 Common and Office Online |
| `20.20.32.0/19` | v4 | Microsoft 365 Common and Office Online |

## Use it

**nginx: allow only this provider**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/microsoft-365/microsoft-365-merged.txt | sed 's/.*/allow &;/' > /etc/nginx/microsoft-365-allow.conf
```

```nginx
include /etc/nginx/microsoft-365-allow.conf;
deny all;
```

**ipset + iptables: block this provider**

```bash
ipset create microsoft-365-v4 hash:net -exist
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/microsoft-365/microsoft-365-ipv4.txt | sed 's/^/add microsoft-365-v4 /' | ipset restore -exist
iptables -I INPUT -m set --match-set microsoft-365-v4 src -j DROP
```

**ufw: allow this provider on port 443**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/microsoft-365/microsoft-365-merged.txt | while read -r net; do ufw allow from "$net" to any port 443 proto tcp; done
```

**jq: only one service**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/microsoft-365/microsoft-365.json | jq -r '.ranges[] | select(.services | index("Microsoft 365 Common and Office Online")) | .cidr'
```

---

Data comes only from the provider's official feed and is checked daily. Providers can change their ranges at any time. This project is not affiliated with Microsoft 365.
