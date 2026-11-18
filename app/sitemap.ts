import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getLocalizedUrls } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
	return ["/", "/menu", "/gallery"].flatMap((pathname) => {
		const languages = getLocalizedUrls(pathname);
		return routing.locales.map((locale) => ({
			url: languages[locale],
			alternates: { languages },
		}));
	});
}
