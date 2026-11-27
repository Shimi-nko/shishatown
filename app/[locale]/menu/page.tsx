import { notFound, unstable_rethrow } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { CatalogStatus } from "@/components/catalog-status";
import { MenuCategoryContent } from "@/components/menu-category-content";
import { MenuNav } from "@/components/menu-nav";
import { getMenuWithSlugs } from "@/lib/menu";
import { getPageMetadata } from "@/lib/metadata";
import { priceListEnabled } from "@/lib/price-list";

type Props = {
	params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
	if (!priceListEnabled) return {};

	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: "Menu" });
	return getPageMetadata("/menu", locale, {
		title: t("pageTitle"),
		description: t("metadataDescription"),
	});
}

export default async function MenuPage({ params }: Props) {
	if (!priceListEnabled) notFound();

	const { locale } = await params;
	const [menu, t] = await Promise.all([
		getMenuWithSlugs(locale).catch((error: unknown) => {
			unstable_rethrow(error);
			console.error("Failed to load menu page", error);
			return null;
		}),
		getTranslations("Menu"),
	]);

	return (
		<section className="site-container page-start grid gap-6 md:gap-8">
			<header className="grid gap-3">
				<h1 className="page-title">{t("pageTitle")}</h1>
				<p className="max-w-[65ch] text-pretty text-muted-foreground">
					{t("pageSubtitle")}
				</p>
			</header>
			{!menu?.length ? (
				<CatalogStatus
					message={t(menu === null ? "unavailable" : "empty")}
					unavailable={menu === null}
				/>
			) : (
				<div className="catalog-layout">
					<MenuNav
						ariaLabel={t("navigationLabel")}
						chooserLabel={t("categories")}
						sections={menu.map((category) => ({
							id: category.slug,
							label: category.name,
						}))}
					/>
					<div className="catalog-sections max-w-2xl">
						{menu.map((category) => (
							<section
								key={category.id}
								id={String(category.id)}
								data-menu-category=""
								className="catalog-anchor relative grid gap-3"
							>
								{category.legacySlug && (
									<span
										id={category.legacySlug}
										className="absolute top-0 scroll-mt-[inherit]"
									/>
								)}
								<h2
									id={category.slug}
									tabIndex={-1}
									className="section-title scroll-mt-[inherit]"
								>
									{category.name}
								</h2>
								<MenuCategoryContent category={category} />
							</section>
						))}
					</div>
				</div>
			)}
		</section>
	);
}
