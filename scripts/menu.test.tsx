import { afterEach, expect, mock, spyOn, test } from "bun:test";
import type { MenuCategoryResource } from "@client/client.schemas";
import { renderToStaticMarkup } from "react-dom/server";
import { MenuCategoryContent } from "../src/components/menu-category-content";

mock.module("server-only", () => ({}));
const { getMenu } = await import("../src/lib/menu");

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
				id: 1,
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
						id: 2,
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
