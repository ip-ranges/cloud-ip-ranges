# Contributing

Thanks for helping. The most useful contributions are **new providers**, **bug reports about wrong or missing ranges**, and **recipes** for tools people use.

## The one rule: official sources only

A provider is added only if the provider **itself publishes** its IP list at a stable URL (JSON, CSV, geofeed or plain text). We don't add:

- ranges guessed from ASNs, WHOIS or BGP data,
- lists collected by third parties,
- one-off lists copied from a help page that has no machine-readable version.

This keeps every file traceable to the company that owns the addresses.

## Request a provider

[Open a "Request a provider" issue](https://github.com/ip-ranges/cloud-ip-ranges/issues/new?template=new-provider.yml) with a link to the provider's official feed and the page that documents it.

## Add a provider yourself

1. In [scripts/providers.mjs](scripts/providers.mjs), add an entry in the right category section:

   ```js
   {
     id: 'example',                       // folder and file name: lowercase, dashes
     name: 'Example Cloud',
     category: 'cloud',                   // cloud | cdn | hosting | saas
     website: 'https://example.com',
     description: 'One or two sentences: what these ranges are used for.',
     source: 'https://example.com/ip-ranges.json',  // the feed itself
     docs: 'https://example.com/docs/ip-ranges',    // the page that documents it
     fetch: async () => parsers.lines(await getText('https://example.com/ips.txt')),
   },
   ```

2. Reuse a parser if you can: `lines` (text), `ipArray` (JSON array), `geofeed` (CSV), `anyCidrs` (any JSON). Otherwise add one to `parsers` that returns `{ cidr, service, region }` rows.
3. Add an offline test with a small sample of the real feed in [tests/parsers.test.mjs](tests/parsers.test.mjs).
4. Run:

   ```bash
   node --test tests/
   node scripts/update.mjs --only example
   ```

5. Open a pull request. Include the generated `providers/example/` folder or leave it to the daily job; both are fine.

Everything else (the provider folder, its README, the category and combined files, the main README tables) is generated.

## Report a problem

[Open a bug report](https://github.com/ip-ranges/cloud-ip-ranges/issues/new?template=bug.yml) if a range is missing, wrong, or a feed has been failing. Include the provider, the IP or CIDR, and a link to the provider's official feed or docs.

## Don't edit generated files by hand

`providers/`, `categories/`, `all/`, `providers.json`, `changelog.json`, `CHANGELOG.md` and the tables in `README.md` are rebuilt by `scripts/update.mjs` every day. Change the script instead.

## Style

- Node.js 18+, ES modules, no dependencies.
- Keep parsers small and pure (no network calls) so they can be tested offline.
