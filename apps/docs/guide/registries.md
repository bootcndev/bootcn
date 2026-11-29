---
description: 'Add components from other registries to a Bootcn project with bootcn add @scope/item, and host your own registry of components for your team as static JSON on any https host.'
---

# Registries

Bootcn's components come from its registry at bootcn.dev. A team can host
its own registry too (your design system, your company's blocks) and add
its items with the same CLI, next to Bootcn's. This needs CLI 0.9 or newer.

## Using another registry

Name the registry in `bootcn.json`, under `registries`, by a scope that
starts with `@`:

```json
{
  "registry": "https://bootcn.dev",
  "registries": {
    "@acme": "https://ui.acme.dev/r",
    "@local": "./design-system/dist"
  }
}
```

A registry is an `https://` URL or a folder (relative to the project). Then
add its items as `@scope/item`:

```bash
npx bootcn add @acme/pricing-card button
```

- `list` shows each registry's items after Bootcn's, `info @acme/card` shows
  where an item comes from, and `diff` compares every installed item,
  whichever registry it came from.
- The MCP server lists and installs them too, so assistants see your team's
  components.
- `add` reminds you which items do not come from Bootcn: review them like
  any code you copy into your project.

## Hosting your own

A registry is a folder of static JSON files on any web server with
`https://` (GitHub Pages, Netlify, an S3 bucket), or a folder in your
repository:

```text
index.json        the list of items
r/<name>.json     one file per item, with its files' content inlined
```

`index.json`:

```json
{
  "name": "acme",
  "version": "1.4.0",
  "items": [
    {
      "name": "pricing-card",
      "type": "registry:block",
      "title": "Pricing card",
      "description": "Our pricing card with the plan switch.",
      "version": "1.0.0"
    }
  ]
}
```

`r/pricing-card.json`:

```json
{
  "name": "pricing-card",
  "type": "registry:block",
  "title": "Pricing card",
  "description": "Our pricing card with the plan switch.",
  "version": "1.0.0",
  "registryDependencies": ["button", "badge", "@acme/plan-switch"],
  "files": [
    {
      "path": "pricing-card.html",
      "target": "pricing-card.html",
      "type": "registry:component",
      "content": "<div class=\"acme-pricing\">…</div>"
    },
    {
      "path": "pricing-card.css",
      "target": "pricing-card.css",
      "type": "registry:style",
      "content": ".acme-pricing { … }"
    }
  ]
}
```

- **Dependencies** without a scope (`button`) come from Bootcn's registry,
  so your items can build on Bootcn's. Your own items are named with your
  scope (`@acme/plan-switch`).
- **File types** decide the folder from the project's `paths`:
  `registry:component` (HTML or PHP), `registry:style` (CSS),
  `registry:script` and `registry:lib` (JavaScript), `registry:page`.
- **Item names** are lowercase kebab-case. Targets are relative paths; the
  CLI refuses anything that would write outside the project.
- **React and Vue:** add `r/react/<name>.json` or `r/vue/<name>.json` with
  `registry:react` or `registry:vue` files, as Bootcn does.

The full rules are in the JSON schemas:
[registry-index](https://bootcn.dev/schema/registry-index.schema.json) and
[registry-item](https://bootcn.dev/schema/registry-item.schema.json).

### Building it

Keep each item as a folder with its files and a `manifest.json` (the item
without the `content`), and generate the registry with a short script:

```js
// build-registry.mjs: node build-registry.mjs src dist
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const [src, out] = process.argv.slice(2);
const items = [];
await mkdir(join(out, 'r'), { recursive: true });
for (const name of await readdir(src)) {
  const manifest = JSON.parse(await readFile(join(src, name, 'manifest.json'), 'utf8'));
  for (const file of manifest.files) {
    file.content = await readFile(join(src, name, file.path), 'utf8');
  }
  await writeFile(join(out, 'r', `${name}.json`), JSON.stringify(manifest, null, 2));
  const { name: item, type, title, description, version, categories } = manifest;
  const files = manifest.files.map(({ type, target }) => ({ type, target }));
  items.push({ name: item, type, title, description, version, categories, files });
}
const index = { name: 'acme', version: '1.0.0', items };
await writeFile(join(out, 'index.json'), JSON.stringify(index, null, 2));
```

Publish `dist` and point `registries` at it. To pin a version, publish each
release under its own path (`/v/1.4.0/`) and point projects there.
