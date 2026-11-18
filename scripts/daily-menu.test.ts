import { afterEach, expect, mock, spyOn, test } from "bun:test";

mock.module("server-only", () => ({}));
const { getDailyMenu } = await import("../src/lib/daily-menu");

afterEach(() => mock.restore());

test("fetches the published daily lineup in the requested language", async () => {
	const menu = {
		date: "2026-11-18",
		flavours: [{ id: 1, name: "Лайм", marketing_name: null }],
	};
	const fetch = spyOn(globalThis, "fetch").mockResolvedValue(
		Response.json({ data: menu }),
	);

	expect(await getDailyMenu("uk")).toEqual(menu);
	expect(fetch).toHaveBeenCalledWith(
		"https://shishatown-admin.carma.dev/api/v1/daily-menu",
		{
			method: "GET",
			next: { revalidate: 60 },
			headers: { Accept: "application/json", "Accept-Language": "uk" },
		},
	);
});

test("distinguishes an absent lineup from a failed daily-menu request", async () => {
	spyOn(globalThis, "fetch")
		.mockResolvedValueOnce(Response.json({}, { status: 404 }))
		.mockResolvedValueOnce(
			Response.json({ data: { date: "2026-11-18", flavours: [] } }),
		)
		.mockResolvedValueOnce(Response.json({}, { status: 503 }));

	expect(await getDailyMenu("sk")).toBeNull();
	expect(await getDailyMenu("sk")).toBeNull();
	await expect(getDailyMenu("sk")).rejects.toThrow("503");
});
