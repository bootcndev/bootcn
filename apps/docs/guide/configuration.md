---
description: 'The bootcn.json file: where components, CSS and JavaScript are installed, the registry URL and options for PHP, Laravel, React and Vue projects.'
---

# Configuration

`bootcn init` writes `bootcn.json` in the project root:

```json
{
  "$schema": "https://bootcn.dev/schema/config.schema.json",
  "registry": "https://bootcn.dev",
  "style": "default",
  "bootstrap": "5.3",
  "paths": {
    "components": "components/ui",
    "css": "assets/css",
    "js": "assets/js",
    "lib": "assets/js/lib"
  }
}
```

| Key          | Meaning                                                                         |
| ------------ | ------------------------------------------------------------------------------- |
| `registry`   | Where components come from: an `https://` URL or a local folder                 |
| `registries` | Other registries by scope, for `@scope/item` names ([Registries](./registries)) |
| `bootstrap`  | The Bootstrap version your project uses: `5.3`, or `6.0` (preview)              |
| `style`      | `default` or `soft`, the style chosen with `init`                               |
| `paths`      | Where each kind of file is written, relative to the project root                |

For PHP projects with a `public/` directory, `init` proposes
`public/assets/...` for CSS and JavaScript, and `"pages": "public"` for
[templates](../templates/). Without `paths.pages`, template pages go to the
project root.

## Pinning a registry version

The default registry always serves the latest components. To keep a project
on a fixed set, point `registry` at a published version:

```json
{
  "registry": "https://bootcn.dev/v/0.2.0"
}
```

The list of versions is in
[versions.json](https://bootcn.dev/versions.json).

## Your own registry

A registry is a folder of static JSON files, so you can host your own (for
example your company's components). Name it under `registries` and add its
items as `@scope/item`, next to Bootcn's: see [Registries](./registries).
