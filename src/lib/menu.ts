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

function slugify(name: string) {
	return name
		.toLowerCase()
		.normalize("NFD")
		.replace(/(\p{Script=Latin})\p{M}+/gu, "$1")
		.normalize("NFC")
		.replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")
		.replace(/^-|-$/g, "");
}

function withCategorySlugs(
	menu: Awaited<ReturnType<typeof getMenu>>,
	legacySlugs?: ReadonlyMap<number, string>,
) {
	const legacyOwners = new Map<string, number>();
	for (const [id, slug] of legacySlugs ?? []) {
		legacyOwners.set(slug, id);
	}
	const categories = menu.map((category) => ({
		...category,
		slug: slugify(category.name),
	}));
	const slugCounts = new Map<string, number>();
	for (const { slug } of categories) {
		slugCounts.set(slug, (slugCounts.get(slug) ?? 0) + 1);
	}

	return categories.map((category) => {
		const { id, slug: candidate } = category;
		const legacyOwner = legacyOwners.get(candidate);
		const slug =
			candidate &&
			!/^\d+$/.test(candidate) &&
			slugCounts.get(candidate) === 1 &&
			(legacyOwner === undefined || legacyOwner === id)
				? candidate
				: `${candidate || "category"}--${id}`;
		const legacySlug = legacySlugs?.get(id);
		return {
			...category,
			slug,
			legacySlug: legacySlug === slug ? undefined : legacySlug,
		};
	});
}

export const getMenuWithSlugs = cache(async (locale: string) => {
	if (locale === routing.defaultLocale) {
		return withCategorySlugs(await getMenu(locale));
	}

	const [menu, defaultMenu] = await Promise.all([
		getMenu(locale),
		getMenu(routing.defaultLocale),
	]);
	// Reserve previously published Slovak anchors so they still identify the same category.
	const legacySlugs = new Map(
		withCategorySlugs(defaultMenu).map(({ id, slug }) => [id, slug]),
	);
	return withCategorySlugs(menu, legacySlugs);
});
