import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getLocalizedUrls } from "@/lib/metadata";
import { priceListEnabled } from "@/lib/price-list";

export default function sitemap(): MetadataRoute.Sitemap {
	const pathnames = priceListEnabled
		? ["/", "/menu", "/gallery"]
		: ["/", "/gallery"];
	return pathnames.flatMap((pathname) => {
		const languages = getLocalizedUrls(pathname);
		return routing.locales.map((locale) => ({
			url: languages[locale],
			alternates: { languages },
		}));
	});
}
