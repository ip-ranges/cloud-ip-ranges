<!-- Generated automatically every day. Do not edit by hand. -->
# Stripe IP ranges

Addresses Stripe sends webhooks from. Allow these to receive Stripe events.

[← All providers](../../README.md#-providers) · [SaaS & services](../../categories/saas/) · [Changelog](../../CHANGELOG.md)

## At a glance

| | |
|---|---|
| **Provider** | [Stripe](https://stripe.com) |
| **Category** | SaaS & services |
| **IPv4 ranges** | 15 |
| **IPv6 ranges** | 0 |
| **IPv4 addresses** | 15 (overlaps counted once) |
| **Services** | 1 |
| **Last checked** | 2026-12-04 |
| **Last changed** | 2026-12-04 |
| **Official source** | https://stripe.com/files/ips/ips_webhooks.json |
| **Provider docs** | https://docs.stripe.com/ips |

## Download

| File | Contents | Links |
|---|---|---|
| [`stripe.txt`](stripe.txt) | Every range, IPv4 and IPv6, one CIDR per line | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/stripe/stripe.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/stripe/stripe.txt) |
| [`stripe-ipv4.txt`](stripe-ipv4.txt) | IPv4 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/stripe/stripe-ipv4.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/stripe/stripe-ipv4.txt) |
| [`stripe-ipv6.txt`](stripe-ipv6.txt) | IPv6 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/stripe/stripe-ipv6.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/stripe/stripe-ipv6.txt) |
| [`stripe-merged.txt`](stripe-merged.txt) | Fewest CIDRs covering the same addresses: best for firewalls | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/stripe/stripe-merged.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/stripe/stripe-merged.txt) |
| [`stripe.json`](stripe.json) | Every range with IP version, services and regions | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/stripe/stripe.json) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/stripe/stripe.json) |
| [`stripe.csv`](stripe.csv) | The same as CSV | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/stripe/stripe.csv) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/stripe/stripe.csv) |

These links always point to the latest data.

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/stripe/stripe-ipv4.txt
```

## Recent changes

No changes recorded yet.

## Top services

| Service | Ranges |
|---|---:|
| `webhooks` | 15 |

## Sample

The first 10 of 15 ranges:

| CIDR | IP | Services |
|---|---|---|
| `3.18.12.63/32` | v4 | webhooks |
| `3.69.109.8/32` | v4 | webhooks |
| `3.120.168.93/32` | v4 | webhooks |
| `3.130.192.231/32` | v4 | webhooks |
| `13.235.14.237/32` | v4 | webhooks |
| `13.235.122.149/32` | v4 | webhooks |
| `18.211.135.69/32` | v4 | webhooks |
| `35.154.171.200/32` | v4 | webhooks |
| `35.157.207.129/32` | v4 | webhooks |
| `52.15.183.38/32` | v4 | webhooks |

## Use it

**nginx: allow only this provider**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/stripe/stripe-merged.txt | sed 's/.*/allow &;/' > /etc/nginx/stripe-allow.conf
```

```nginx
include /etc/nginx/stripe-allow.conf;
deny all;
```

**ipset + iptables: block this provider**

```bash
ipset create stripe-v4 hash:net -exist
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/stripe/stripe-ipv4.txt | sed 's/^/add stripe-v4 /' | ipset restore -exist
iptables -I INPUT -m set --match-set stripe-v4 src -j DROP
```

**ufw: allow this provider on port 443**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/stripe/stripe-merged.txt | while read -r net; do ufw allow from "$net" to any port 443 proto tcp; done
```

**jq: only one service**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/stripe/stripe.json | jq -r '.ranges[] | select(.services | index("webhooks")) | .cidr'
```

---

Data comes only from the provider's official feed and is checked daily. Providers can change their ranges at any time. This project is not affiliated with Stripe.
