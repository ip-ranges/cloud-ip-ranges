<!-- Generated automatically every day. Do not edit by hand. -->
# Google Cloud IP ranges

Ranges used by Google Cloud customer resources (Compute Engine, GKE, Cloud Run and more), by region. Does not include Google's own services such as Search or Gmail; see google.

[← All providers](../../README.md#-providers) · [Cloud platforms](../../categories/cloud/) · [Changelog](../../CHANGELOG.md)

## At a glance

| | |
|---|---|
| **Provider** | [Google Cloud](https://cloud.google.com) |
| **Category** | Cloud platforms |
| **IPv4 ranges** | 1,058 |
| **IPv6 ranges** | 95 |
| **IPv4 addresses** | 19,385,984 (overlaps counted once) |
| **Services** | 1 |
| **Regions** | 48 |
| **Last checked** | 2026-12-04 |
| **Last changed** | 2026-12-04 |
| **Official source** | https://www.gstatic.com/ipranges/cloud.json |
| **Provider docs** | https://cloud.google.com/compute/docs/faq#find_ip_range |

## Download

| File | Contents | Links |
|---|---|---|
| [`google-cloud.txt`](google-cloud.txt) | Every range, IPv4 and IPv6, one CIDR per line | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/google-cloud/google-cloud.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/google-cloud/google-cloud.txt) |
| [`google-cloud-ipv4.txt`](google-cloud-ipv4.txt) | IPv4 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/google-cloud/google-cloud-ipv4.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/google-cloud/google-cloud-ipv4.txt) |
| [`google-cloud-ipv6.txt`](google-cloud-ipv6.txt) | IPv6 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/google-cloud/google-cloud-ipv6.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/google-cloud/google-cloud-ipv6.txt) |
| [`google-cloud-merged.txt`](google-cloud-merged.txt) | Fewest CIDRs covering the same addresses: best for firewalls | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/google-cloud/google-cloud-merged.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/google-cloud/google-cloud-merged.txt) |
| [`google-cloud.json`](google-cloud.json) | Every range with IP version, services and regions | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/google-cloud/google-cloud.json) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/google-cloud/google-cloud.json) |
| [`google-cloud.csv`](google-cloud.csv) | The same as CSV | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/google-cloud/google-cloud.csv) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/google-cloud/google-cloud.csv) |

These links always point to the latest data.

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/google-cloud/google-cloud-ipv4.txt
```

## Recent changes

No changes recorded yet.

## Top services

| Service | Ranges |
|---|---:|
| `Google Cloud` | 1,153 |

## Top regions

| Region | Ranges |
|---|---:|
| `us-central1` | 111 |
| `us-west1` | 70 |
| `europe-west1` | 57 |
| `us-east4` | 55 |
| `asia-southeast1` | 52 |
| `us-east1` | 50 |
| `global` | 44 |
| `europe-west4` | 41 |
| `europe-west2` | 40 |
| `asia-south1` | 36 |

…and 38 more in [`google-cloud.json`](google-cloud.json).

## Sample

The first 10 of 1,153 ranges:

| CIDR | IP | Services | Regions |
|---|---|---|---|
| `8.34.208.0/23` | v4 | Google Cloud | europe-west1 |
| `8.34.210.0/24` | v4 | Google Cloud | us-central1 |
| `8.34.211.0/24` | v4 | Google Cloud | europe-west1 |
| `8.34.212.0/22` | v4 | Google Cloud | us-central1 |
| `8.34.216.0/22` | v4 | Google Cloud | us-central1 |
| `8.34.220.0/22` | v4 | Google Cloud | europe-west1 |
| `8.35.192.0/21` | v4 | Google Cloud | us-central1 |
| `8.228.0.0/19` | v4 | Google Cloud | us-west4 |
| `8.228.32.0/19` | v4 | Google Cloud | europe-west2 |
| `8.228.64.0/18` | v4 | Google Cloud | us-east4 |

## Use it

**nginx: allow only this provider**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/google-cloud/google-cloud-merged.txt | sed 's/.*/allow &;/' > /etc/nginx/google-cloud-allow.conf
```

```nginx
include /etc/nginx/google-cloud-allow.conf;
deny all;
```

**ipset + iptables: block this provider**

```bash
ipset create google-cloud-v4 hash:net -exist
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/google-cloud/google-cloud-ipv4.txt | sed 's/^/add google-cloud-v4 /' | ipset restore -exist
iptables -I INPUT -m set --match-set google-cloud-v4 src -j DROP
```

**ufw: allow this provider on port 443**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/google-cloud/google-cloud-merged.txt | while read -r net; do ufw allow from "$net" to any port 443 proto tcp; done
```

**jq: only one service**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/google-cloud/google-cloud.json | jq -r '.ranges[] | select(.services | index("Google Cloud")) | .cidr'
```

---

Data comes only from the provider's official feed and is checked daily. Providers can change their ranges at any time. This project is not affiliated with Google Cloud.
