<!-- Generated automatically every day. Do not edit by hand. -->
# Atlassian IP ranges

Atlassian cloud products (Jira, Confluence, Bitbucket and more), by product and region.

[← All providers](../../README.md#-providers) · [SaaS & services](../../categories/saas/) · [Changelog](../../CHANGELOG.md)

## At a glance

| | |
|---|---|
| **Provider** | [Atlassian](https://www.atlassian.com) |
| **Category** | SaaS & services |
| **IPv4 ranges** | 115 |
| **IPv6 ranges** | 60 |
| **IPv4 addresses** | 77,619 (overlaps counted once) |
| **Services** | 12 |
| **Regions** | 16 |
| **Last checked** | 2026-12-04 |
| **Last changed** | 2026-12-04 |
| **Official source** | https://ip-ranges.atlassian.com/ |
| **Provider docs** | https://support.atlassian.com/organization-administration/docs/ip-addresses-and-domains-for-atlassian-cloud-products/ |

## Download

| File | Contents | Links |
|---|---|---|
| [`atlassian.txt`](atlassian.txt) | Every range, IPv4 and IPv6, one CIDR per line | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/atlassian/atlassian.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/atlassian/atlassian.txt) |
| [`atlassian-ipv4.txt`](atlassian-ipv4.txt) | IPv4 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/atlassian/atlassian-ipv4.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/atlassian/atlassian-ipv4.txt) |
| [`atlassian-ipv6.txt`](atlassian-ipv6.txt) | IPv6 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/atlassian/atlassian-ipv6.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/atlassian/atlassian-ipv6.txt) |
| [`atlassian-merged.txt`](atlassian-merged.txt) | Fewest CIDRs covering the same addresses: best for firewalls | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/atlassian/atlassian-merged.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/atlassian/atlassian-merged.txt) |
| [`atlassian.json`](atlassian.json) | Every range with IP version, services and regions | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/atlassian/atlassian.json) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/atlassian/atlassian.json) |
| [`atlassian.csv`](atlassian.csv) | The same as CSV | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/atlassian/atlassian.csv) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/atlassian/atlassian.csv) |

These links always point to the latest data.

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/atlassian/atlassian-ipv4.txt
```

## Recent changes

No changes recorded yet.

## Top services

| Service | Ranges |
|---|---:|
| `confluence` | 106 |
| `jira` | 106 |
| `bitbucket` | 102 |
| `halp` | 99 |
| `statuspage` | 99 |
| `trello` | 99 |
| `opsgenie` | 97 |
| `forge` | 95 |
| `email` | 24 |
| `rovo-crawler` | 13 |

…and 2 more in [`atlassian.json`](atlassian.json).

## Top regions

| Region | Ranges |
|---|---:|
| `global` | 39 |
| `us-east-1` | 37 |
| `us-west-2` | 20 |
| `eu-central-1` | 15 |
| `ap-southeast-1` | 12 |
| `eu-west-1` | 12 |
| `ap-southeast-2` | 11 |
| `ap-northeast-1` | 8 |
| `ap-northeast-2` | 8 |
| `ca-central-1` | 8 |

…and 6 more in [`atlassian.json`](atlassian.json).

## Sample

The first 10 of 175 ranges:

| CIDR | IP | Services | Regions |
|---|---|---|---|
| `3.208.100.243/32` | v4 | bitbucket | us-east-1 |
| `3.216.235.48/32` | v4 | bitbucket | us-east-1 |
| `3.221.151.112/32` | v4 | bitbucket | us-east-1 |
| `13.35.248.0/24` | v4 | bitbucket, confluence, forge, halp, jira, loom, opsgenie, statuspage, trello | global |
| `13.52.5.96/28` | v4 | bitbucket, confluence, forge, halp, jira, opsgenie, statuspage, trello | us-west-1 |
| `13.200.41.128/25` | v4 | bitbucket, confluence, halp, jira, opsgenie, statuspage, trello | ap-south-1 |
| `13.200.41.224/28` | v4 | confluence, forge, halp, jira, opsgenie, statuspage, trello | ap-south-1 |
| `13.200.41.240/28` | v4 | rovo-crawler | ap-south-1 |
| `13.227.180.0/24` | v4 | bitbucket, confluence, forge, halp, jira, loom, opsgenie, statuspage, trello | global |
| `13.227.213.0/24` | v4 | bitbucket, confluence, forge, halp, jira, loom, opsgenie, statuspage, trello | global |

## Use it

**nginx: allow only this provider**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/atlassian/atlassian-merged.txt | sed 's/.*/allow &;/' > /etc/nginx/atlassian-allow.conf
```

```nginx
include /etc/nginx/atlassian-allow.conf;
deny all;
```

**ipset + iptables: block this provider**

```bash
ipset create atlassian-v4 hash:net -exist
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/atlassian/atlassian-ipv4.txt | sed 's/^/add atlassian-v4 /' | ipset restore -exist
iptables -I INPUT -m set --match-set atlassian-v4 src -j DROP
```

**ufw: allow this provider on port 443**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/atlassian/atlassian-merged.txt | while read -r net; do ufw allow from "$net" to any port 443 proto tcp; done
```

**jq: only one service**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/atlassian/atlassian.json | jq -r '.ranges[] | select(.services | index("confluence")) | .cidr'
```

---

Data comes only from the provider's official feed and is checked daily. Providers can change their ranges at any time. This project is not affiliated with Atlassian.
