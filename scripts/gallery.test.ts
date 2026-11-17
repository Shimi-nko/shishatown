import { afterEach, expect, mock, spyOn, test } from "bun:test";

mock.module("server-only", () => ({}));
const { getGallery } = await import("../src/lib/gallery");

afterEach(() => mock.restore());

test("fetches both gallery groups with the locale header and retains image URLs", async () => {
	const shishas = [
		{
			id: 1,
			name: "Avion",
			type: "exclusive",
			image_url: "https://shishatown-admin.carma.dev/storage/shishas/avion.jpg",
			description: null,
		},
	];
	const systems = [
		{ id: 1, name: "Kaloud Lotus", image_url: null, description: null },
	];
	const fetch = spyOn(globalThis, "fetch")
		.mockResolvedValueOnce(Response.json({ data: shishas }))
		.mockResolvedValueOnce(Response.json({ data: systems }));

	expect(await getGallery("uk")).toEqual({ shishas, systems });
	const options = {
		method: "GET",
		next: { revalidate: 300 },
		headers: { Accept: "application/json", "Accept-Language": "uk" },
	};
	expect(fetch).toHaveBeenCalledWith(
		"https://shishatown-admin.carma.dev/api/v1/shishas",
		options,
	);
	expect(fetch).toHaveBeenCalledWith(
		"https://shishatown-admin.carma.dev/api/v1/heat-management-systems",
		options,
	);
});

test("rejects a gallery API failure", async () => {
	spyOn(globalThis, "fetch")
		.mockResolvedValueOnce(
			Response.json({ message: "Unavailable" }, { status: 503 }),
		)
		.mockResolvedValueOnce(Response.json({ data: [] }));
	await expect(getGallery("en")).rejects.toThrow("Failed to load gallery");
});
