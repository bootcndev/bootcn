import { userError } from './errors.js';
import {
  type FetchLike,
  RegistryClient,
  type RegistryIndex,
  type RegistryItem,
  type RegistryLocation,
  parseRegistryLocation,
} from './registry.js';

/** "@acme": a registry's name in bootcn.json and in item names. */
export const SCOPE = /^@[a-z0-9]+(?:-[a-z0-9]+)*$/;
const QUALIFIED = /^(@[a-z0-9]+(?:-[a-z0-9]+)*)\/(.+)$/;

/** Splits "@acme/card" into its scope and item; "button" has no scope. */
export function splitName(name: string): { scope: string | null; item: string } {
  const match = QUALIFIED.exec(name);
  if (match) return { scope: match[1]!, item: match[2]! };
  if (name.startsWith('@')) {
    throw userError(
      `"${name}" is not a valid item name.`,
      'Items from another registry are named "@scope/item", e.g. "@acme/card".',
    );
  }
  return { scope: null, item: name };
}

/**
 * Bootcn's registry plus the registries named in bootcn.json ("registries":
 * { "@acme": "https://…" }). "button" comes from Bootcn's registry,
 * "@acme/card" from @acme's. A dependency without a scope always means
 * Bootcn's registry, so other registries can build on Bootcn's items.
 */
export class Registries {
  readonly main: RegistryClient;
  private readonly scoped = new Map<string, RegistryClient>();
  private readonly origin = new WeakMap<RegistryItem, string | null>();

  constructor(
    main: RegistryClient,
    scoped: Record<string, string>,
    root: string,
    fetchImpl: FetchLike,
  ) {
    this.main = main;
    for (const [scope, value] of Object.entries(scoped)) {
      this.scoped.set(scope, new RegistryClient(parseRegistryLocation(value, root), fetchImpl));
    }
  }

  get location(): RegistryLocation {
    return this.main.location;
  }

  /** The configured scopes, e.g. ["@acme"]. */
  scopes(): string[] {
    return [...this.scoped.keys()].sort();
  }

  client(scope: string | null): RegistryClient {
    if (scope === null) return this.main;
    const client = this.scoped.get(scope);
    if (!client) {
      throw userError(
        `No registry named "${scope}" in bootcn.json.`,
        `Add it under "registries", e.g. "registries": { "${scope}": "https://…/r" }.`,
      );
    }
    return client;
  }

  async getItem(name: string): Promise<RegistryItem> {
    const { scope, item } = splitName(name);
    const found = await this.client(scope).getItem(item);
    this.origin.set(found, scope);
    return found;
  }

  getIndex(scope: string | null = null): Promise<RegistryIndex> {
    return this.client(scope).getIndex();
  }

  /** "@acme/card" for an item that came from @acme, "button" for Bootcn's. */
  qualifiedName(item: RegistryItem): string {
    const scope = this.origin.get(item) ?? null;
    return scope ? `${scope}/${item.name}` : item.name;
  }

  scopeOf(item: RegistryItem): string | null {
    return this.origin.get(item) ?? null;
  }

  /** The item's React or Vue component, from the registry the item came from. */
  getOverlay(framework: 'react' | 'vue', item: RegistryItem): Promise<RegistryItem | null> {
    return this.client(this.scopeOf(item)).getOverlay(framework, item.name);
  }
}
