import "server-only";

import { menuIndex } from "@client/client";
import { hasLocale } from "next-intl";
import { cache } from "react";
import { routing } from "@/i18n/routing";

export const getMenu = cache(async (locale: string) => {
	const language = hasLocale(routing.locales, locale)
		? locale
		: routing.defaultLocale;
	const response = await menuIndex(undefined, {
		// Match the API's Cache-Control: max-age=300.
		next: { revalidate: 300 },
		headers: { Accept: "application/json", "Accept-Language": language },
	});

	if (
		response.status !== 200 ||
		!Array.isArray(response.data?.data) ||
		!response.data.data.every(
			(category) =>
				category &&
				typeof category.id === "number" &&
				typeof category.name === "string",
		)
	) {
		throw new Error(`Failed to load menu (${response.status})`);
	}

	return response.data.data;
});
