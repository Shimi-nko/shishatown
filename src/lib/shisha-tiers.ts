import type { ShishaType } from "@client/client.schemas";

// shortcut: The menu API has no tier field. Replace the item IDs when it exposes one.
export const shishaTierByMenuItemId: Partial<Record<number, ShishaType>> = {
	1: "standard",
	2: "exclusive",
};
