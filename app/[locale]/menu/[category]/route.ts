import { notFound, redirect } from "next/navigation";
import { hasLocale } from "next-intl";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { getMenuWithSlugs } from "@/lib/menu";
import { priceListEnabled } from "@/lib/price-list";

export async function GET(
	request: Request,
	{ params }: { params: Promise<{ category: string; locale: string }> },
) {
	if (!priceListEnabled) notFound();

	const { category, locale } = await params;
	if (!hasLocale(routing.locales, locale)) notFound();

	const menu = await getMenuWithSlugs(locale);
	const match = menu.find(({ id }) => String(id) === category);
	const pathname = getPathname({ href: "/menu", locale });
	const { search } = new URL(request.url);
	const hash = match ? `#${encodeURIComponent(match.slug)}` : "";
	redirect(`${pathname}${search}${hash}`);
}
