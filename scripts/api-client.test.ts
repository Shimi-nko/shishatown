import { afterEach, expect, mock, spyOn, test } from "bun:test";
import {
	authLogin,
	authLogout,
	dailyMenuToday,
	menuIndex,
} from "@client/client";

afterEach(() => mock.restore());

test("fetches the daily menu in the requested language and preserves HTTP errors", async () => {
	const body = { message: "Menu not published" };
	const fetch = spyOn(globalThis, "fetch").mockResolvedValue(
		Response.json(body, { status: 404 }),
	);

	const result = await dailyMenuToday({ lang: "en" });

	expect(fetch).toHaveBeenCalledWith(
		"https://shishatown-admin.carma.dev/api/v1/daily-menu?lang=en",
		{ method: "GET" },
	);
	expect(result.status).toBe(404);
	expect(result.data).toEqual(body);
});

test("sends JSON bodies and forwards Headers without losing the content type", async () => {
	const body = { message: "Invalid credentials", errors: {} };
	const fetch = spyOn(globalThis, "fetch").mockResolvedValue(
		Response.json(body, { status: 422 }),
	);
	const credentials = { email: "customer@example.com", password: "test-only" };

	const result = await authLogin(credentials, undefined, {
		headers: new Headers({ "Accept-Language": "en" }),
	});

	expect(fetch).toHaveBeenCalledWith(
		"https://shishatown-admin.carma.dev/api/v1/auth/login",
		{
			method: "POST",
			headers: { "Content-Type": "application/json", "accept-language": "en" },
			body: JSON.stringify(credentials),
		},
	);
	expect(result.status).toBe(422);
	expect(result.data).toEqual(body);
});

test("forwards bearer authentication and accepts an empty logout response", async () => {
	const fetch = spyOn(globalThis, "fetch").mockResolvedValue(
		new Response(null, { status: 204 }),
	);

	const result = await authLogout(undefined, {
		headers: { Authorization: "Bearer test-token" },
	});

	expect(fetch).toHaveBeenCalledWith(
		"https://shishatown-admin.carma.dev/api/v1/auth/logout",
		{ method: "POST", headers: { Authorization: "Bearer test-token" } },
	);
	expect(result.status).toBe(204);
});

test("preserves cache headers and accepts an empty conditional response", async () => {
	const etag = '"menu-en-v1"';
	const responseHeaders = {
		"Cache-Control": "public, max-age=300",
		ETag: etag,
		Vary: "Accept-Language",
	};
	const fetch = spyOn(globalThis, "fetch").mockResolvedValue(
		new Response(null, { status: 304, headers: responseHeaders }),
	);
	const headers = { "Accept-Language": "en", "If-None-Match": etag };

	const result = await menuIndex(undefined, { headers });

	expect(fetch).toHaveBeenCalledWith(
		"https://shishatown-admin.carma.dev/api/v1/menu",
		{ method: "GET", headers },
	);
	expect(result.status).toBe(304);
	for (const [name, value] of Object.entries(responseHeaders)) {
		expect(result.headers.get(name)).toBe(value);
	}
});
