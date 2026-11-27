import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export const siteUrl =
	process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const isIndexable =
	process.env.NODE_ENV === "production" &&
	siteUrl.replace(/\/$/, "") === "https://www.shishatown.sk";

export function getLocalizedUrls(pathname: string): Record<string, string> {
	const languages = Object.fromEntries(
		routing.locales.map((locale) => [
			locale,
			new URL(getPathname({ href: pathname, locale }), siteUrl).href,
		]),
	);
	return { ...languages, "x-default": languages[routing.defaultLocale] };
}

export function getPageMetadata(pathname: string, locale: string): Metadata {
	if (!hasLocale(routing.locales, locale)) return {};

	const languages = getLocalizedUrls(pathname);
	return { alternates: { canonical: languages[locale], languages } };
}
