# Contributing

Thanks for helping. This repo contains the **data**; it is rebuilt automatically every day from each provider's official feed. The most useful contributions are:

- **Requesting a provider** that publishes its own IP list
- **Reporting** wrong, missing or stale ranges
- **Recipes** for tools people use (firewalls, web servers, cloud WAFs)
- **Docs** improvements

## The one rule: official sources only

A provider is added only if the provider **itself publishes** its IP list at a stable URL (JSON, CSV, geofeed or plain text). We don't add:

- ranges guessed from ASNs, WHOIS or BGP data,
- lists collected by third parties,
- one-off lists copied from a help page that has no machine-readable version.

This keeps every file traceable to the company that owns the addresses.

## Request a provider

[Open a "Request a provider" issue](https://github.com/ip-ranges/cloud-ip-ranges/issues/new?template=new-provider.yml) with a link to the provider's official feed and the page that documents it.

## Report a problem

[Open a bug report](https://github.com/ip-ranges/cloud-ip-ranges/issues/new?template=bug.yml) if a range is missing or wrong, or a provider shows ⚠️ for several days. Include the provider, the IP or CIDR, and a link to the provider's official feed or docs. Check the [changelog](CHANGELOG.md) first: a range that disappeared may have been removed by the provider.

## Recipes and docs

Pull requests that improve the README text, FAQ or firewall recipes are welcome.

## Please don't edit generated files

`providers/`, `categories/`, `all/`, `providers.json`, `changelog.json`, `CHANGELOG.md` and the provider tables in `README.md` are rebuilt every day, so manual edits would be overwritten. Open an issue instead.
