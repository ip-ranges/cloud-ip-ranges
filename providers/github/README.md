<!-- Generated automatically every day. Do not edit by hand. -->
# GitHub IP ranges

GitHub's own addresses: web, API, git, webhooks (hooks), Actions runners, Pages, Packages and more, by purpose.

[← All providers](../../README.md#-providers) · [SaaS & services](../../categories/saas/) · [Changelog](../../CHANGELOG.md)

## At a glance

| | |
|---|---|
| **Provider** | [GitHub](https://github.com) |
| **Category** | SaaS & services |
| **IPv4 ranges** | 6,012 |
| **IPv6 ranges** | 2,734 |
| **IPv4 addresses** | 28,660,664 (overlaps counted once) |
| **Services** | 13 |
| **Last checked** | 2026-12-04 |
| **Last changed** | 2026-12-04 |
| **Official source** | https://api.github.com/meta |
| **Provider docs** | https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/about-githubs-ip-addresses |

## Download

| File | Contents | Links |
|---|---|---|
| [`github.txt`](github.txt) | Every range, IPv4 and IPv6, one CIDR per line | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/github/github.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/github/github.txt) |
| [`github-ipv4.txt`](github-ipv4.txt) | IPv4 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/github/github-ipv4.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/github/github-ipv4.txt) |
| [`github-ipv6.txt`](github-ipv6.txt) | IPv6 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/github/github-ipv6.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/github/github-ipv6.txt) |
| [`github-merged.txt`](github-merged.txt) | Fewest CIDRs covering the same addresses: best for firewalls | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/github/github-merged.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/github/github-merged.txt) |
| [`github.json`](github.json) | Every range with IP version, services and regions | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/github/github.json) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/github/github.json) |
| [`github.csv`](github.csv) | The same as CSV | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/github/github.csv) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/github/github.csv) |

These links always point to the latest data.

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/github/github-ipv4.txt
```

## Recent changes

No changes recorded yet.

## Top services

| Service | Ranges |
|---|---:|
| `actions` | 8,350 |
| `codespaces` | 191 |
| `git` | 111 |
| `web` | 91 |
| `copilot` | 82 |
| `shared_ingress` | 75 |
| `packages` | 32 |
| `api` | 26 |
| `pages` | 10 |
| `hooks` | 9 |

…and 3 more in [`github.json`](github.json).

## Sample

The first 10 of 8,746 ranges:

| CIDR | IP | Services |
|---|---|---|
| `3.41.210.0/24` | v4 | actions |
| `3.42.157.0/24` | v4 | actions |
| `3.219.87.128/32` | v4 | actions |
| `4.147.189.192/28` | v4 | codespaces |
| `4.148.0.0/16` | v4 | actions |
| `4.149.0.0/18` | v4 | actions |
| `4.149.64.0/19` | v4 | actions |
| `4.149.96.0/19` | v4 | actions |
| `4.149.128.0/17` | v4 | actions |
| `4.149.173.80/28` | v4 | copilot, git, packages, shared_ingress, web |

## Use it

**nginx: allow only this provider**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/github/github-merged.txt | sed 's/.*/allow &;/' > /etc/nginx/github-allow.conf
```

```nginx
include /etc/nginx/github-allow.conf;
deny all;
```

**ipset + iptables: block this provider**

```bash
ipset create github-v4 hash:net -exist
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/github/github-ipv4.txt | sed 's/^/add github-v4 /' | ipset restore -exist
iptables -I INPUT -m set --match-set github-v4 src -j DROP
```

**ufw: allow this provider on port 443**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/github/github-merged.txt | while read -r net; do ufw allow from "$net" to any port 443 proto tcp; done
```

**jq: only one service**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/github/github.json | jq -r '.ranges[] | select(.services | index("actions")) | .cidr'
```

---

Data comes only from the provider's official feed and is checked daily. Providers can change their ranges at any time. This project is not affiliated with GitHub.
