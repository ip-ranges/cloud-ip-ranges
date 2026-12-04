<!-- Generated automatically every day. Do not edit by hand. -->
# Oracle Cloud Infrastructure IP ranges

Oracle Cloud Infrastructure (OCI) public ranges, by region, tagged OCI or OSN (Oracle Services Network).

[← All providers](../../README.md#-providers) · [Cloud platforms](../../categories/cloud/) · [Changelog](../../CHANGELOG.md)

## At a glance

| | |
|---|---|
| **Provider** | [Oracle Cloud Infrastructure](https://www.oracle.com/cloud/) |
| **Category** | Cloud platforms |
| **IPv4 ranges** | 1,121 |
| **IPv6 ranges** | 0 |
| **IPv4 addresses** | 4,589,578 (overlaps counted once) |
| **Services** | 3 |
| **Regions** | 57 |
| **Last checked** | 2026-12-04 |
| **Last changed** | 2026-12-04 |
| **Official source** | https://docs.oracle.com/en-us/iaas/tools/public_ip_ranges.json |
| **Provider docs** | https://docs.oracle.com/en-us/iaas/Content/General/Concepts/addressranges.htm |

## Download

| File | Contents | Links |
|---|---|---|
| [`oracle.txt`](oracle.txt) | Every range, IPv4 and IPv6, one CIDR per line | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/oracle/oracle.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/oracle/oracle.txt) |
| [`oracle-ipv4.txt`](oracle-ipv4.txt) | IPv4 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/oracle/oracle-ipv4.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/oracle/oracle-ipv4.txt) |
| [`oracle-ipv6.txt`](oracle-ipv6.txt) | IPv6 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/oracle/oracle-ipv6.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/oracle/oracle-ipv6.txt) |
| [`oracle-merged.txt`](oracle-merged.txt) | Fewest CIDRs covering the same addresses: best for firewalls | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/oracle/oracle-merged.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/oracle/oracle-merged.txt) |
| [`oracle.json`](oracle.json) | Every range with IP version, services and regions | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/oracle/oracle.json) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/oracle/oracle.json) |
| [`oracle.csv`](oracle.csv) | The same as CSV | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/oracle/oracle.csv) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/oracle/oracle.csv) |

These links always point to the latest data.

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/oracle/oracle-ipv4.txt
```

## Recent changes

No changes recorded yet.

## Top services

| Service | Ranges |
|---|---:|
| `OCI` | 573 |
| `OSN` | 548 |
| `OBJECT_STORAGE` | 68 |

## Top regions

| Region | Ranges |
|---|---:|
| `us-ashburn-1` | 72 |
| `eu-frankfurt-1` | 62 |
| `us-phoenix-1` | 57 |
| `uk-london-1` | 44 |
| `sa-saopaulo-1` | 41 |
| `ap-tokyo-1` | 39 |
| `eu-amsterdam-1` | 34 |
| `us-chicago-1` | 32 |
| `ap-sydney-1` | 31 |
| `us-sanjose-1` | 31 |

…and 47 more in [`oracle.json`](oracle.json).

## Sample

The first 10 of 1,121 ranges:

| CIDR | IP | Services | Regions |
|---|---|---|---|
| `38.104.155.92/31` | v4 | OSN | ca-montreal-1 |
| `40.233.0.0/19` | v4 | OCI | mx-monterrey-1 |
| `40.233.64.0/18` | v4 | OCI | ca-toronto-1 |
| `51.170.32.0/19` | v4 | OCI | eu-madrid-1 |
| `51.170.80.0/20` | v4 | OCI | me-abudhabi-1 |
| `51.170.128.0/20` | v4 | OCI | af-casablanca-1 |
| `51.170.152.0/21` | v4 | OCI | af-casablanca-1 |
| `51.170.176.0/20` | v4 | OCI | eu-amsterdam-1 |
| `62.115.179.220/31` | v4 | OSN | eu-amsterdam-1 |
| `62.115.179.228/31` | v4 | OSN | eu-amsterdam-1 |

## Use it

**nginx: allow only this provider**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/oracle/oracle-merged.txt | sed 's/.*/allow &;/' > /etc/nginx/oracle-allow.conf
```

```nginx
include /etc/nginx/oracle-allow.conf;
deny all;
```

**ipset + iptables: block this provider**

```bash
ipset create oracle-v4 hash:net -exist
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/oracle/oracle-ipv4.txt | sed 's/^/add oracle-v4 /' | ipset restore -exist
iptables -I INPUT -m set --match-set oracle-v4 src -j DROP
```

**ufw: allow this provider on port 443**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/oracle/oracle-merged.txt | while read -r net; do ufw allow from "$net" to any port 443 proto tcp; done
```

**jq: only one service**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/oracle/oracle.json | jq -r '.ranges[] | select(.services | index("OCI")) | .cidr'
```

---

Data comes only from the provider's official feed and is checked daily. Providers can change their ranges at any time. This project is not affiliated with Oracle Cloud Infrastructure.
