<!-- Generated automatically every day. Do not edit by hand. -->
# Microsoft Azure IP ranges

Microsoft Azure public cloud ranges from the weekly Service Tags file, with the Azure service and region for each range.

[← All providers](../../README.md#-providers) · [Cloud platforms](../../categories/cloud/) · [Changelog](../../CHANGELOG.md)

## At a glance

| | |
|---|---|
| **Provider** | [Microsoft Azure](https://azure.microsoft.com) |
| **Category** | Cloud platforms |
| **IPv4 ranges** | 49,471 |
| **IPv6 ranges** | 21,339 |
| **IPv4 addresses** | 65,993,265 (overlaps counted once) |
| **Services** | 102 |
| **Regions** | 79 |
| **Last checked** | 2026-12-04 |
| **Last changed** | 2026-12-04 |
| **Official source** | https://www.microsoft.com/en-us/download/details.aspx?id=56519 |
| **Provider docs** | https://learn.microsoft.com/en-us/azure/virtual-network/service-tags-overview |

## Download

| File | Contents | Links |
|---|---|---|
| [`azure.txt`](azure.txt) | Every range, IPv4 and IPv6, one CIDR per line | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/azure/azure.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/azure/azure.txt) |
| [`azure-ipv4.txt`](azure-ipv4.txt) | IPv4 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/azure/azure-ipv4.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/azure/azure-ipv4.txt) |
| [`azure-ipv6.txt`](azure-ipv6.txt) | IPv6 only | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/azure/azure-ipv6.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/azure/azure-ipv6.txt) |
| [`azure-merged.txt`](azure-merged.txt) | Fewest CIDRs covering the same addresses: best for firewalls | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/azure/azure-merged.txt) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/azure/azure-merged.txt) |
| [`azure.json`](azure.json) | Every range with IP version, services and regions | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/azure/azure.json) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/azure/azure.json) |
| [`azure.csv`](azure.csv) | The same as CSV | [raw](https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/azure/azure.csv) · [CDN](https://cdn.jsdelivr.net/gh/ip-ranges/cloud-ip-ranges@main/providers/azure/azure.csv) |

These links always point to the latest data.

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/azure/azure-ipv4.txt
```

## Recent changes

No changes recorded yet.

## Top services

| Service | Ranges |
|---|---:|
| `AzureCloud` | 21,959 |
| `AzureMonitor` | 3,256 |
| `MicrosoftCloudAppSecurity` | 2,299 |
| `AzureStorage` | 2,087 |
| `LogicApps` | 1,949 |
| `AzureDatabricksServerless` | 1,822 |
| `PowerPlatformInfra` | 1,587 |
| `AzureSQL` | 1,517 |
| `CognitiveServicesManagement` | 1,511 |
| `AzureIdentity` | 1,434 |

…and 92 more in [`azure.json`](azure.json).

## Top regions

| Region | Ranges |
|---|---:|
| `eastus2` | 2,644 |
| `eastus` | 2,297 |
| `westeurope` | 2,271 |
| `northeurope` | 1,891 |
| `centralus` | 1,877 |
| `southcentralus` | 1,668 |
| `westus` | 1,610 |
| `uksouth` | 1,366 |
| `westus2` | 1,207 |
| `southeastasia` | 1,133 |

…and 69 more in [`azure.json`](azure.json).

## Sample

The first 10 of 70,810 ranges:

| CIDR | IP | Services | Regions |
|---|---|---|---|
| `4.144.0.0/14` | v4 | AzureCloud |  |
| `4.144.0.0/17` | v4 | AzureCloud | eastasia |
| `4.144.9.0/26` | v4 | AzureSQL | eastasia |
| `4.144.9.64/27` | v4 | AzureSQL | eastasia |
| `4.144.10.32/27` | v4 | AzureMonitor | eastasia |
| `4.144.10.64/26` | v4 | AzureMonitor | eastasia |
| `4.144.15.72/29` | v4 | AzureAttestation | eastasia |
| `4.144.32.35/32` | v4 | LogicApps | eastasia |
| `4.144.51.0/24` | v4 | PowerPlatformPlex | eastasia |
| `4.144.52.0/25` | v4 | PowerPlatformPlex | eastasia |

## Use it

**nginx: allow only this provider**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/azure/azure-merged.txt | sed 's/.*/allow &;/' > /etc/nginx/azure-allow.conf
```

```nginx
include /etc/nginx/azure-allow.conf;
deny all;
```

**ipset + iptables: block this provider**

```bash
ipset create azure-v4 hash:net -exist
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/azure/azure-ipv4.txt | sed 's/^/add azure-v4 /' | ipset restore -exist
iptables -I INPUT -m set --match-set azure-v4 src -j DROP
```

**ufw: allow this provider on port 443**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/azure/azure-merged.txt | while read -r net; do ufw allow from "$net" to any port 443 proto tcp; done
```

**jq: only one service**

```bash
curl -s https://raw.githubusercontent.com/ip-ranges/cloud-ip-ranges/main/providers/azure/azure.json | jq -r '.ranges[] | select(.services | index("AzureCloud")) | .cidr'
```

---

Data comes only from the provider's official feed and is checked daily. Providers can change their ranges at any time. This project is not affiliated with Microsoft Azure.
