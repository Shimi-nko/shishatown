import { afterEach, expect, mock, spyOn, test } from "bun:test";
import type { OpeningHourResource } from "@client/client.schemas";
import { renderToStaticMarkup } from "react-dom/server";

mock.module("server-only", () => ({}));
let locale = "en";
mock.module("next-intl/server", () => ({
	getLocale: async () => locale,
	getTranslations: async () => (key: string) =>
		({ closed: "Closed", unavailable: "Hours unavailable" })[key],
}));
const { getOpeningHours, groupOpeningHours } = await import(
	"../src/lib/opening-hours"
);
const { OpeningHours } = await import("../src/components/opening-hours");

afterEach(() => {
	mock.restore();
	locale = "en";
});

const open = (day: number, opens_at = "15:00", closes_at = "23:00") => ({
	day,
	is_closed: false,
	opens_at,
	closes_at,
});
const closed: OpeningHourResource = {
	day: 7,
	is_closed: true,
	opens_at: null,
	closes_at: null,
};

test("fetches hours with the locale and five-minute cache, ordered Monday first", async () => {
	const hours = [closed, open(1)];
	const fetch = spyOn(globalThis, "fetch").mockResolvedValue(
		Response.json({ data: hours }),
	);
	expect(await getOpeningHours("uk")).toEqual([open(1), closed]);
	expect(fetch).toHaveBeenCalledWith(
		"https://shishatown-admin.carma.dev/api/v1/opening-hours",
		{
			method: "GET",
			next: { revalidate: 300 },
			headers: { Accept: "application/json", "Accept-Language": "uk" },
		},
	);
});

test("groups only consecutive days with matching hours, preserving missing and closed days", () => {
	const hours = [open(1), open(2), open(4), open(5, "17:00"), closed];
	expect(groupOpeningHours(hours)).toEqual([
		{ ...open(1), lastDay: 2 },
		{ ...open(4), lastDay: 4 },
		{ ...open(5, "17:00"), lastDay: 5 },
		{ ...closed, lastDay: 7 },
	]);
	expect(hours[0]).toEqual(open(1));
});

test("renders day 1 as Monday, day 7 as Sunday, closures and overnight hours", async () => {
	spyOn(globalThis, "fetch").mockResolvedValue(
		Response.json({ data: [open(1, "18:00", "02:00"), closed] }),
	);
	const html = renderToStaticMarkup(await OpeningHours({ className: "hours" }));
	expect(html).toContain("Monday");
	expect(html).toContain("Sunday");
	expect(html).toContain("6:00 PM – 2:00 AM");
	expect(html).toContain("Closed");
	expect(html).not.toContain("Tuesday");
});

test("uses Ukrainian day names with the uk locale", async () => {
	locale = "uk";
	spyOn(globalThis, "fetch").mockResolvedValue(
		Response.json({ data: [open(1), open(2), closed] }),
	);
	const html = renderToStaticMarkup(await OpeningHours({ className: "hours" }));
	expect(html).toContain("понеділок");
	expect(html).toContain("вівторок");
	expect(html).toContain("неділя");
	expect(html).toContain("15:00 – 23:00");
});

test("shows unavailable hours for missing, malformed or failed API responses", async () => {
	spyOn(console, "error").mockImplementation(() => {});
	const fetch = spyOn(globalThis, "fetch");
	for (const data of [
		[],
		null,
		[null],
		[open(0)],
		[open(8)],
		[open(1, "25:00")],
		[open(1), open(1)],
	]) {
		fetch.mockResolvedValue(Response.json({ data }));
		const html = renderToStaticMarkup(
			await OpeningHours({ className: "hours" }),
		);
		expect(html).toContain("Hours unavailable");
		expect(html).not.toContain("Closed");
	}
	fetch.mockResolvedValue(Response.json({}, { status: 503 }));
	expect(await getOpeningHours("en")).toEqual([]);
});
