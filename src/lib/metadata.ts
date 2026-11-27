import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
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

export async function getPageMetadata(
	pathname: string,
	locale: string,
	copy?: { title: string; description: string },
): Promise<Metadata> {
	if (!hasLocale(routing.locales, locale)) return {};

	const t = await getTranslations({ locale, namespace: "Metadata" });
	const languages = getLocalizedUrls(pathname);
	const canonical = languages[locale];
	const siteName = t("siteName");
	const title = copy ? `${copy.title} | ${siteName}` : t("title");
	const description = copy?.description ?? t("description");
	const images = ["/assets/main_background.jpg"];
	return {
		title,
		description,
		keywords: t("keywords"),
		robots: { index: isIndexable, follow: isIndexable },
		alternates: { canonical, languages },
		openGraph: {
			title,
			description,
			siteName,
			locale: t("ogLocale"),
			type: "website",
			url: canonical,
			images,
		},
		twitter: { card: "summary_large_image", title, description, images },
	};
}
