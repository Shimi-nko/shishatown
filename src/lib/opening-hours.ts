import "server-only";

import { openingHourIndex } from "@client/client";
import type { OpeningHourResource } from "@client/client.schemas";
import { unstable_rethrow } from "next/navigation";
import { cache } from "react";

export const getOpeningHours = cache(async (locale: string) => {
	try {
		const response = await openingHourIndex(undefined, {
			// Match the API's Cache-Control: max-age=300.
			next: { revalidate: 300 },
			headers: { Accept: "application/json", "Accept-Language": locale },
		});
		const time = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
		if (
			response.status !== 200 ||
			!Array.isArray(response.data?.data) ||
			!response.data.data.every(
				(entry) =>
					entry &&
					Number.isInteger(entry.day) &&
					entry.day >= 1 &&
					entry.day <= 7 &&
					typeof entry.is_closed === "boolean" &&
					(entry.is_closed ||
						(typeof entry.opens_at === "string" &&
							time.test(entry.opens_at) &&
							typeof entry.closes_at === "string" &&
							time.test(entry.closes_at))),
			) ||
			new Set(response.data.data.map(({ day }) => day)).size !==
				response.data.data.length
		) {
			throw new Error(`Failed to load opening hours (${response.status})`);
		}
		return response.data.data.toSorted((a, b) => a.day - b.day);
	} catch (error) {
		unstable_rethrow(error);
		console.error("Failed to load opening hours", error);
		return [];
	}
});

export function groupOpeningHours(hours: OpeningHourResource[]) {
	const groups: (OpeningHourResource & { lastDay: number })[] = [];
	for (const entry of hours) {
		const previous = groups.at(-1);
		if (
			previous &&
			previous.lastDay + 1 === entry.day &&
			previous.is_closed === entry.is_closed &&
			previous.opens_at === entry.opens_at &&
			previous.closes_at === entry.closes_at
		) {
			previous.lastDay = entry.day;
		} else {
			groups.push({ ...entry, lastDay: entry.day });
		}
	}
	return groups;
}
