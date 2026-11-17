import "server-only";

import { heatManagementSystemIndex, shishaIndex } from "@client/client";

export async function getGallery(locale: string) {
	const options: RequestInit = {
		// Match the API's Cache-Control: max-age=300.
		next: { revalidate: 300 },
		headers: { Accept: "application/json", "Accept-Language": locale },
	};
	const [shishas, systems] = await Promise.all([
		shishaIndex(undefined, options),
		heatManagementSystemIndex(undefined, options),
	]);

	if (
		shishas.status !== 200 ||
		systems.status !== 200 ||
		!Array.isArray(shishas.data?.data) ||
		!Array.isArray(systems.data?.data)
	) {
		throw new Error("Failed to load gallery");
	}

	return { shishas: shishas.data.data, systems: systems.data.data };
}
