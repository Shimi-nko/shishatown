import { getTranslations } from "next-intl/server";
import { MenuCategoryContent } from "@/components/menu-category-content";
import { MenuNav } from "@/components/menu-nav";
import { getMenuWithSlugs } from "@/lib/menu";
import { getPageMetadata } from "@/lib/metadata";

type Props = {
	params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
	return getPageMetadata("/menu", (await params).locale);
}

export default async function MenuPage({ params }: Props) {
	const { locale } = await params;
	const [menu, t] = await Promise.all([
		getMenuWithSlugs(locale),
		getTranslations("Menu"),
	]);

	return (
		<section className="site-container flex flex-col gap-6 pt-8 md:gap-8 md:pt-12">
			<header className="flex flex-col items-start gap-3">
				<h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
					{t("pageTitle")}
				</h1>
				<p className="max-w-2xl text-base text-muted-foreground">
					{t("pageSubtitle")}
				</p>
			</header>
			{menu.length === 0 ? (
				<p>{t("empty")}</p>
			) : (
				<div className="grid w-full min-w-0 max-w-5xl items-start gap-6 lg:grid-cols-[minmax(11rem,1fr)_minmax(0,3fr)] lg:gap-8">
					<MenuNav
						ariaLabel={t("navigationLabel")}
						chooserLabel={t("categories")}
						sections={menu.map((category) => ({
							id: category.slug,
							label: category.name,
						}))}
					/>
					<div className="flex min-w-0 flex-col gap-9 md:gap-12">
						{menu.map((category) => (
							<section
								key={category.id}
								id={String(category.id)}
								data-menu-category=""
								className="relative flex scroll-mt-[calc(var(--header-height)+3.5rem)] flex-col gap-3 lg:scroll-mt-[calc(var(--header-height)+1rem)]"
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
									className="scroll-mt-[inherit] text-xl font-semibold tracking-tight wrap-anywhere md:text-2xl"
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
