import type { Asset, Collection, Item, ItemCollection, LandingPage } from "@/api/generated/model";


/**
 * Anything that can be the top-level `value` driven by the current `href`: a
 * STAC Catalog, Collection, Item, or {@link ItemCollection}.
 */
export type StacValue =
  | LandingPage
  | Collection
  | Item
  | ItemCollection;

export type StacAssets = { [k: string]: Asset };
