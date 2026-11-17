import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getMenu } from "@/lib/menu";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

function entry(path: string): MetadataRoute.Sitemap[number] {
	const url = `${baseUrl}${path}`;
	const languages = Object.fromEntries(
		routing.locales.map((l) => [l, url]),
	) as Record<string, string>;
	return {
		url,
		lastModified: new Date(),
		alternates: { languages },
	};
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const menu = await getMenu(routing.defaultLocale);
	const paths = [
		"/",
		"/menu",
		"/gallery",
		...menu.map(({ id }) => `/menu/${id}`),
	];
	return paths.map(entry);
}
