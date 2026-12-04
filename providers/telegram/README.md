<!-- Generated automatically every day. Do not edit by hand. -->
# Telegram IP ranges

Telegram's server networks, including the addresses Telegram bot webhooks come from.

[← All providers](../../README.md#-providers) · [SaaS & services](../../categories/saas/) · [Changelog](../../CHANGELOG.md)

## At a glance

| | |
|---|---|
| **Provider** | [Telegram](https://telegram.org) |
| **Category** | SaaS & services |
| **IPv4 ranges** | 9 |
| **IPv6 ranges** | 5 |
| **IPv4 addresses** | 11,008 (overlaps counted once) |
| **Last checked** | 2026-12-04 |
| **Last changed** | 2026-12-04 |
| **Official source** | https://core.telegram.org/resources/cidr.txt |
| **Provider docs** | https://core.telegram.org/resources/cidr.txt |

## Download

| File | Contents | Links |
|---|---|---|
| [`telegram.txt`](telegram.txt) | Every range, IPv4 and IPv6, one CIDR per line | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/telegram/telegram.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/telegram/telegram.txt) |
| [`telegram-ipv4.txt`](telegram-ipv4.txt) | IPv4 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/telegram/telegram-ipv4.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/telegram/telegram-ipv4.txt) |
| [`telegram-ipv6.txt`](telegram-ipv6.txt) | IPv6 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/telegram/telegram-ipv6.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/telegram/telegram-ipv6.txt) |
| [`telegram-merged.txt`](telegram-merged.txt) | Fewest CIDRs covering the same addresses: best for firewalls | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/telegram/telegram-merged.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/telegram/telegram-merged.txt) |
| [`telegram.json`](telegram.json) | Every range with IP version, services and regions | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/telegram/telegram.json) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/telegram/telegram.json) |
| [`telegram.csv`](telegram.csv) | The same as CSV | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/telegram/telegram.csv) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/telegram/telegram.csv) |

These links always point to the latest data.

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/telegram/telegram-ipv4.txt
```

## Recent changes

No changes recorded yet.

## Sample

The first 10 of 14 ranges:

| CIDR | IP |
|---|---|
| `91.105.192.0/23` | v4 |
| `91.108.4.0/22` | v4 |
| `91.108.8.0/22` | v4 |
| `91.108.12.0/22` | v4 |
| `91.108.16.0/22` | v4 |
| `91.108.20.0/22` | v4 |
| `91.108.56.0/22` | v4 |
| `149.154.160.0/20` | v4 |
| `185.76.151.0/24` | v4 |
| `2001:67c:4e8::/48` | v6 |

## Use it

**nginx: allow only this provider**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/telegram/telegram-merged.txt | sed 's/.*/allow &;/' > /etc/nginx/telegram-allow.conf
```

```nginx
include /etc/nginx/telegram-allow.conf;
deny all;
```

**ipset + iptables: block this provider**

```bash
ipset create telegram-v4 hash:net -exist
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/telegram/telegram-ipv4.txt | sed 's/^/add telegram-v4 /' | ipset restore -exist
iptables -I INPUT -m set --match-set telegram-v4 src -j DROP
```

**ufw: allow this provider on port 443**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/telegram/telegram-merged.txt | while read -r net; do ufw allow from "$net" to any port 443 proto tcp; done
```

---

Data comes only from the provider's official feed and is checked daily. Providers can change their ranges at any time. This project is not affiliated with Telegram.
