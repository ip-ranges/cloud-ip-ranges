<!-- Generated automatically every day. Do not edit by hand. -->
# Datadog IP ranges

Datadog addresses by purpose: webhooks, synthetics, API, agents and more (US1 site).

[← All providers](../../README.md#-providers) · [SaaS & services](../../categories/saas/) · [Changelog](../../CHANGELOG.md)

## At a glance

| | |
|---|---|
| **Provider** | [Datadog](https://www.datadoghq.com) |
| **Category** | SaaS & services |
| **IPv4 ranges** | 146 |
| **IPv6 ranges** | 2 |
| **IPv4 addresses** | 5,594 (overlaps counted once) |
| **Services** | 11 |
| **Last checked** | 2026-12-04 |
| **Last changed** | 2026-12-04 |
| **Official source** | https://ip-ranges.datadoghq.com/ |
| **Provider docs** | https://docs.datadoghq.com/api/latest/ip-ranges/ |

## Download

| File | Contents | Links |
|---|---|---|
| [`datadog.txt`](datadog.txt) | Every range, IPv4 and IPv6, one CIDR per line | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/datadog/datadog.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/datadog/datadog.txt) |
| [`datadog-ipv4.txt`](datadog-ipv4.txt) | IPv4 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/datadog/datadog-ipv4.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/datadog/datadog-ipv4.txt) |
| [`datadog-ipv6.txt`](datadog-ipv6.txt) | IPv6 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/datadog/datadog-ipv6.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/datadog/datadog-ipv6.txt) |
| [`datadog-merged.txt`](datadog-merged.txt) | Fewest CIDRs covering the same addresses: best for firewalls | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/datadog/datadog-merged.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/datadog/datadog-merged.txt) |
| [`datadog.json`](datadog.json) | Every range with IP version, services and regions | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/datadog/datadog.json) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/datadog/datadog.json) |
| [`datadog.csv`](datadog.csv) | The same as CSV | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/datadog/datadog.csv) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/datadog/datadog.csv) |

These links always point to the latest data.

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/datadog/datadog-ipv4.txt
```

## Recent changes

No changes recorded yet.

## Top services

| Service | Ranges |
|---|---:|
| `synthetics` | 108 |
| `webhooks` | 38 |
| `agents` | 2 |
| `api` | 2 |
| `apm` | 2 |
| `global` | 2 |
| `logs` | 2 |
| `orchestrator` | 2 |
| `process` | 2 |
| `remote-configuration` | 2 |

…and 1 more in [`datadog.json`](datadog.json).

## Sample

The first 10 of 148 ranges:

| CIDR | IP | Services |
|---|---|---|
| `3.1.36.99/32` | v4 | synthetics |
| `3.1.219.207/32` | v4 | synthetics |
| `3.18.172.189/32` | v4 | synthetics |
| `3.18.188.104/32` | v4 | synthetics |
| `3.18.197.0/32` | v4 | synthetics |
| `3.35.66.96/32` | v4 | synthetics |
| `3.36.177.119/32` | v4 | synthetics |
| `3.40.2.64/29` | v4 | synthetics |
| `3.40.134.72/29` | v4 | synthetics |
| `3.41.0.88/29` | v4 | synthetics |

## Use it

**nginx: allow only this provider**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/datadog/datadog-merged.txt | sed 's/.*/allow &;/' > /etc/nginx/datadog-allow.conf
```

```nginx
include /etc/nginx/datadog-allow.conf;
deny all;
```

**ipset + iptables: block this provider**

```bash
ipset create datadog-v4 hash:net -exist
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/datadog/datadog-ipv4.txt | sed 's/^/add datadog-v4 /' | ipset restore -exist
iptables -I INPUT -m set --match-set datadog-v4 src -j DROP
```

**ufw: allow this provider on port 443**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/datadog/datadog-merged.txt | while read -r net; do ufw allow from "$net" to any port 443 proto tcp; done
```

**jq: only one service**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/datadog/datadog.json | jq -r '.ranges[] | select(.services | index("synthetics")) | .cidr'
```

---

Data comes only from the provider's official feed and is checked daily. Providers can change their ranges at any time. This project is not affiliated with Datadog.
