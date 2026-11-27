import "server-only";

import { dailyMenuToday } from "@client/client";

export async function getDailyMenu(locale: string) {
	const response = await dailyMenuToday(undefined, {
		// Let the API switch lineups at its configured publish time.
		cache: "no-store",
		headers: { Accept: "application/json", "Accept-Language": locale },
	});

	// The generated union only lists the documented statuses.
	const status: number = response.status;
	if (response.status === 404) return null;
	if (response.status !== 200) {
		throw new Error(`Failed to load daily menu (${status})`);
	}

	const menu = response.data?.data;
	if (
		!menu ||
		typeof menu.date !== "string" ||
		!/^\d{4}-\d{2}-\d{2}$/.test(menu.date) ||
		!Number.isFinite(Date.parse(menu.date)) ||
		!Array.isArray(menu.flavours) ||
		!menu.flavours.every(
			(flavour) =>
				flavour &&
				typeof flavour.id === "number" &&
				typeof flavour.name === "string" &&
				flavour.name.trim(),
		)
	) {
		throw new Error("Invalid daily menu");
	}

	return menu.flavours.length ? menu : null;
}
