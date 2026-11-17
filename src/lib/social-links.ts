import "server-only";

import { socialLinkIndex } from "@client/client";
import type { SocialLinkResource } from "@client/client.schemas";
import { unstable_rethrow } from "next/navigation";
import { cache } from "react";

export const getSocialLinks = cache(
	async (locale: string): Promise<SocialLinkResource[]> => {
		try {
			const response = await socialLinkIndex(undefined, {
				// Match the API's Cache-Control: max-age=300.
				next: { revalidate: 300 },
				headers: { Accept: "application/json", "Accept-Language": locale },
			});
			if (response.status !== 200 || !Array.isArray(response.data?.data)) {
				throw new Error(`Invalid social links response (${response.status})`);
			}
			return response.data.data.filter(
				(link) =>
					link &&
					typeof link.platform === "string" &&
					link.platform.trim() &&
					typeof link.url === "string" &&
					/^https?:\/\//i.test(link.url) &&
					URL.canParse(link.url),
			);
		} catch (error) {
			unstable_rethrow(error);
			console.error("Failed to load social links", error);
			return [];
		}
	},
);
