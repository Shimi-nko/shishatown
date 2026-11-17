import { afterEach, expect, mock, spyOn, test } from "bun:test";

mock.module("server-only", () => ({}));
const { getSocialLinks } = await import("../src/lib/social-links");

afterEach(() => mock.restore());

test("fetches social profiles for the selected locale in admin order", async () => {
	const profiles = [
		{ platform: "tiktok", url: "https://www.tiktok.com/@example" },
		{ platform: "instagram", url: "https://www.instagram.com/new-profile" },
		{ platform: "youtube", url: "https://www.youtube.com/@example" },
		{ platform: "Other network", url: "http://example.com/profile" },
	];
	const fetch = spyOn(globalThis, "fetch").mockResolvedValueOnce(
		Response.json({ data: profiles }),
	);

	expect(await getSocialLinks("uk")).toEqual(profiles);
	expect(fetch).toHaveBeenCalledWith(
		"https://shishatown-admin.carma.dev/api/v1/socials",
		{
			method: "GET",
			next: { revalidate: 300 },
			headers: { Accept: "application/json", "Accept-Language": "uk" },
		},
	);
});

test("drops malformed entries and URLs other than absolute HTTP or HTTPS", async () => {
	const valid = { platform: "youtube", url: "https://example.com/video" };
	spyOn(globalThis, "fetch").mockResolvedValueOnce(
		Response.json({
			data: [
				null,
				{ platform: 42, url: "https://example.com" },
				{ platform: "facebook", url: 42 },
				{ platform: "   ", url: "https://example.com" },
				{ platform: "facebook", url: "/profile" },
				{ platform: "facebook", url: "//example.com/profile" },
				{ platform: "facebook", url: "https://" },
				{ platform: "facebook", url: "mailto:info@example.com" },
				{ platform: "facebook", url: "javascript:void(0)" },
				valid,
			],
		}),
	);

	expect(await getSocialLinks("en")).toEqual([valid]);
});

test("leaves profiles empty when the API returns none or fails", async () => {
	const log = spyOn(console, "error").mockImplementation(() => {});
	spyOn(globalThis, "fetch")
		.mockResolvedValueOnce(Response.json({ data: [] }))
		.mockResolvedValueOnce(
			Response.json({ message: "Unavailable" }, { status: 503 }),
		);

	expect(await getSocialLinks("sk")).toEqual([]);
	expect(log).not.toHaveBeenCalled();
	expect(await getSocialLinks("en")).toEqual([]);
	expect(log).toHaveBeenCalledTimes(1);
});
