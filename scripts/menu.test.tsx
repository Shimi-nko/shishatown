import { afterEach, expect, mock, spyOn, test } from "bun:test";
import type { MenuCategoryResource } from "@client/client.schemas";
import { NextIntlClientProvider } from "next-intl";
import { renderToStaticMarkup } from "react-dom/server";
import messages from "../messages/en.json";
import { MenuCategoryContent } from "../src/components/menu-category-content";

mock.module("server-only", () => ({}));
const { getMenu, getMenuWithSlugs } = await import("../src/lib/menu");

afterEach(() => mock.restore());

test.each([
	"sk",
	"en",
	"de",
	"ru",
	"uk",
])("fetches the menu on the server using the %s Accept-Language header", async (locale) => {
	const menu = [{ id: 1, name: "Menu", sort_order: 1 }];
	const fetch = spyOn(globalThis, "fetch").mockResolvedValue(
		Response.json({ data: menu }),
	);

	expect(await getMenu(locale)).toEqual(menu);
	expect(fetch).toHaveBeenCalledWith(
		"https://shishatown-admin.carma.dev/api/v1/menu",
		{
			method: "GET",
			next: { revalidate: 300 },
			headers: { Accept: "application/json", "Accept-Language": locale },
		},
	);
});

test("generates unique menu slugs from localized names", async () => {
	const names = [
		"Niečo pod zub",
		"Víno",
		"Vino!",
		"Vino-2",
		"Чаї й кава",
		"???",
		"9",
	];
	spyOn(globalThis, "fetch").mockResolvedValue(
		Response.json({
			data: names.map((name, index) => ({
				id: index + 1,
				name,
				sort_order: index + 1,
			})),
		}),
	);

	expect((await getMenuWithSlugs("sk")).map(({ slug }) => slug)).toEqual([
		"nieco-pod-zub",
		"vino--2",
		"vino--3",
		"vino-2",
		"чаї-й-кава",
		"category--6",
		"9--7",
	]);
});

test("localizes menu slugs and keeps legacy anchors on their original categories", async () => {
	spyOn(globalThis, "fetch")
		.mockResolvedValueOnce(
			Response.json({
				data: [
					{ id: 9, name: "Snacks", sort_order: 1 },
					{ id: 10, name: "Pivo", sort_order: 2 },
					{ id: 11, name: "Beer", sort_order: 3 },
					{ id: 12, name: "Water", sort_order: 4 },
				],
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				data: [
					{ id: 9, name: "Niečo pod zub", sort_order: 1 },
					{ id: 10, name: "Káva", sort_order: 2 },
					{ id: 11, name: "Pivo", sort_order: 3 },
				],
			}),
		);

	expect(
		(await getMenuWithSlugs("en")).map(({ name, slug, legacySlug }) => ({
			name,
			slug,
			legacySlug,
		})),
	).toEqual([
		{ name: "Snacks", slug: "snacks", legacySlug: "nieco-pod-zub" },
		{ name: "Pivo", slug: "pivo--10", legacySlug: "kava" },
		{ name: "Beer", slug: "beer", legacySlug: "pivo" },
		{ name: "Water", slug: "water", legacySlug: undefined },
	]);
});

test("rejects API failures and malformed responses instead of showing an empty menu", async () => {
	const fetch = spyOn(globalThis, "fetch").mockResolvedValue(
		Response.json({ message: "Unavailable" }, { status: 503 }),
	);
	await expect(getMenu("en")).rejects.toThrow("Failed to load menu (503)");

	fetch.mockResolvedValue(Response.json({ data: null }));
	await expect(getMenu("en")).rejects.toThrow("Failed to load menu (200)");

	fetch.mockResolvedValue(Response.json({ data: [null] }));
	await expect(getMenu("en")).rejects.toThrow("Failed to load menu (200)");
});

test("renders API names, sizes and decimal prices for parent and child categories", () => {
	const category: MenuCategoryResource = {
		id: 1,
		name: "Drinks",
		sort_order: 1,
		items: [
			{
				id: 21,
				name: "Coffee & milk",
				size: null,
				price: "2.50",
				sort_order: 1,
			},
		],
		children: [
			{
				id: 2,
				name: "Tea from API",
				sort_order: 1,
				items: [
					{
						id: 22,
						name: "Green tea",
						size: "0.5 l",
						price: "3.90",
						sort_order: 1,
					},
				],
			},
		],
	};
	const html = renderToStaticMarkup(
		<MenuCategoryContent category={category} />,
	);

	expect(html).toContain("Coffee &amp; milk");
	expect(html).toContain("Tea from API");
	expect(html).toContain("Green tea");
	expect(html).toContain("0.5 l");
	expect(html).toContain("2.50 €");
	expect(html).toContain("3.90 €");
});

test("links hookah tiers to their gallery sections and uses level-three category headings", () => {
	const category: MenuCategoryResource = {
		id: 1,
		name: "Hookahs",
		sort_order: 1,
		items: [
			{ id: 1, name: "Standard", size: null, price: "13.50", sort_order: 1 },
			{ id: 2, name: "Exclusive", size: null, price: "17.50", sort_order: 2 },
		],
		children: [{ id: 2, name: "Extras", sort_order: 1 }],
	};
	const html = renderToStaticMarkup(
		<NextIntlClientProvider
			locale="en"
			messages={messages}
			timeZone="Europe/Bratislava"
		>
			<MenuCategoryContent category={category} />
		</NextIntlClientProvider>,
	);

	expect(html).toContain('href="/en/gallery#standard"');
	expect(html).toContain("View Standard models");
	expect(html).toContain('href="/en/gallery#exclusive"');
	expect(html).toContain("View Exclusive models");
	expect(html).toContain("Extras</h3>");
});
