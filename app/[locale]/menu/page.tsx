import { getTranslations, setRequestLocale } from "next-intl/server";
import { MenuCategoryContent } from "@/components/menu-category-content";
import { MenuNav } from "@/components/menu-nav";
import { getMenu } from "@/lib/menu";

type Props = {
	params: Promise<{ locale: string }>;
};

export default async function MenuPage({ params }: Props) {
	const { locale } = await params;
	setRequestLocale(locale);
	const [menu, t] = await Promise.all([
		getMenu(locale),
		getTranslations("Menu"),
	]);

	return (
		<section className="flex flex-col gap-10 px-6 py-8 md:px-16 md:py-12">
			<header className="flex flex-col items-start gap-3">
				<h1 className="text-3xl font-medium tracking-tight md:text-5xl">
					{t("pageTitle")}
				</h1>
				<p className="max-w-2xl text-base text-foreground/80">
					{t("pageSubtitle")}
				</p>
			</header>
			{menu.length === 0 ? (
				<p>{t("empty")}</p>
			) : (
				<>
					<MenuNav
						ariaLabel={t("navigationLabel")}
						sections={menu.map((category) => ({
							id: String(category.id),
							label: category.name,
						}))}
					/>
					<div className="flex flex-col gap-12">
						{menu.map((category) => (
							<section
								key={category.id}
								id={String(category.id)}
								className="flex flex-col gap-6 scroll-mt-[calc(var(--header-height)+4.5rem)]"
							>
								<h2 className="text-xl font-semibold uppercase tracking-wide">
									{category.name}
								</h2>
								<MenuCategoryContent category={category} />
							</section>
						))}
					</div>
				</>
			)}
		</section>
	);
}
