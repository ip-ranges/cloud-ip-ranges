<!-- Generated automatically every day. Do not edit by hand. -->
# Amazon Web Services IP ranges

The largest public cloud. The feed covers EC2, S3, CloudFront, Route 53 and every other AWS service, by region.

[← All providers](../../README.md#-providers) · [Cloud platforms](../../categories/cloud/) · [Changelog](../../CHANGELOG.md)

## At a glance

| | |
|---|---|
| **Provider** | [Amazon Web Services](https://aws.amazon.com) |
| **Category** | Cloud platforms |
| **IPv4 ranges** | 8,007 |
| **IPv6 ranges** | 3,538 |
| **IPv4 addresses** | 102,113,963 (overlaps counted once) |
| **Services** | 27 |
| **Regions** | 43 |
| **Last checked** | 2026-12-04 |
| **Last changed** | 2026-12-04 |
| **Official source** | https://ip-ranges.amazonaws.com/ip-ranges.json |
| **Provider docs** | https://docs.aws.amazon.com/vpc/latest/userguide/aws-ip-ranges.html |

## Download

| File | Contents | Links |
|---|---|---|
| [`aws.txt`](aws.txt) | Every range, IPv4 and IPv6, one CIDR per line | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/aws/aws.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/aws/aws.txt) |
| [`aws-ipv4.txt`](aws-ipv4.txt) | IPv4 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/aws/aws-ipv4.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/aws/aws-ipv4.txt) |
| [`aws-ipv6.txt`](aws-ipv6.txt) | IPv6 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/aws/aws-ipv6.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/aws/aws-ipv6.txt) |
| [`aws-merged.txt`](aws-merged.txt) | Fewest CIDRs covering the same addresses: best for firewalls | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/aws/aws-merged.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/aws/aws-merged.txt) |
| [`aws.json`](aws.json) | Every range with IP version, services and regions | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/aws/aws.json) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/aws/aws.json) |
| [`aws.csv`](aws.csv) | The same as CSV | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/aws/aws.csv) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/aws/aws.csv) |

These links always point to the latest data.

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/aws/aws-ipv4.txt
```

## Recent changes

No changes recorded yet.

## Top services

| Service | Ranges |
|---|---:|
| `AMAZON` | 9,417 |
| `EC2` | 4,507 |
| `S3` | 1,155 |
| `ROUTE53_RESOLVER` | 638 |
| `IVS_REALTIME` | 254 |
| `CLOUDFRONT` | 252 |
| `API_GATEWAY` | 216 |
| `EFS` | 206 |
| `GLOBALACCELERATOR` | 181 |
| `WORKSPACES_GATEWAYS` | 116 |

…and 17 more in [`aws.json`](aws.json).

## Top regions

| Region | Ranges |
|---|---:|
| `us-east-1` | 1,456 |
| `us-west-2` | 815 |
| `eu-central-1` | 656 |
| `us-west-1` | 585 |
| `us-east-2` | 584 |
| `eu-west-1` | 530 |
| `ap-southeast-1` | 427 |
| `eu-west-2` | 417 |
| `ap-northeast-1` | 413 |
| `GLOBAL` | 411 |

…and 33 more in [`aws.json`](aws.json).

## Sample

The first 10 of 11,545 ranges:

| CIDR | IP | Services | Regions |
|---|---|---|---|
| `1.178.1.0/24` | v4 | AMAZON, EC2 | us-west-2 |
| `1.178.4.0/24` | v4 | AMAZON, EC2, S3 | us-east-1 |
| `1.178.5.0/24` | v4 | AMAZON, EC2, S3 | us-east-1 |
| `1.178.6.0/24` | v4 | AMAZON, EC2, S3 | us-east-1 |
| `1.178.7.0/24` | v4 | AMAZON, EC2, S3 | eu-west-1 |
| `1.178.8.0/24` | v4 | AMAZON, EC2, S3 | us-east-2 |
| `1.178.9.0/24` | v4 | AMAZON, EC2, S3 | us-west-2 |
| `1.178.10.0/24` | v4 | AMAZON, EC2, S3 | eu-central-1 |
| `1.178.11.0/24` | v4 | AMAZON, EC2, S3 | ap-southeast-2 |
| `1.178.16.0/24` | v4 | AMAZON, EC2, S3 | me-south-1 |

## Use it

**nginx: allow only this provider**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/aws/aws-merged.txt | sed 's/.*/allow &;/' > /etc/nginx/aws-allow.conf
```

```nginx
include /etc/nginx/aws-allow.conf;
deny all;
```

**ipset + iptables: block this provider**

```bash
ipset create aws-v4 hash:net -exist
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/aws/aws-ipv4.txt | sed 's/^/add aws-v4 /' | ipset restore -exist
iptables -I INPUT -m set --match-set aws-v4 src -j DROP
```

**ufw: allow this provider on port 443**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/aws/aws-merged.txt | while read -r net; do ufw allow from "$net" to any port 443 proto tcp; done
```

**jq: only one service**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/aws/aws.json | jq -r '.ranges[] | select(.services | index("EC2")) | .cidr'
```

---

Data comes only from the provider's official feed and is checked daily. Providers can change their ranges at any time. This project is not affiliated with Amazon Web Services.
