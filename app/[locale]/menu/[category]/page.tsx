import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { MenuCategoryContent } from "@/components/menu-category-content";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Link } from "@/i18n/navigation";
import { getMenu } from "@/lib/menu";

type Props = {
	params: Promise<{ locale: string; category: string }>;
};

export default async function MenuCategoryPage({ params }: Props) {
	const { locale, category: id } = await params;
	setRequestLocale(locale);
	const [menu, t] = await Promise.all([
		getMenu(locale),
		getTranslations("Menu"),
	]);
	const category = menu.find((category) => String(category.id) === id);
	if (!category) notFound();

	return (
		<section className="flex flex-col gap-8 px-6 py-8 md:px-16 md:py-12">
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink
							render={<Link href="/menu">{t("pageTitle")}</Link>}
						/>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbPage>{category.name}</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>
			<header className="flex flex-col items-start gap-3">
				<h1 className="text-3xl font-medium tracking-tight md:text-5xl">
					{category.name}
				</h1>
			</header>
			<MenuCategoryContent category={category} />
		</section>
	);
}
