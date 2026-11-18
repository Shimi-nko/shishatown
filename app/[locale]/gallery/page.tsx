import type {
	HeatManagementSystemResource,
	ShishaResource,
} from "@client/client.schemas";
import { unstable_rethrow } from "next/navigation";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { GalleryImage } from "@/components/gallery-image";
import { MenuNav } from "@/components/menu-nav";
import { getGallery } from "@/lib/gallery";
import { getPageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

type Props = {
	params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
	return getPageMetadata("/gallery", (await params).locale);
}

export default async function GalleryPage({ params }: Props) {
	const { locale } = await params;
	const [t, tMenu, gallery] = await Promise.all([
		getTranslations({ locale, namespace: "Landing.gallery" }),
		getTranslations({ locale, namespace: "Menu" }),
		getGallery(locale).catch((error: unknown) => {
			unstable_rethrow(error);
			console.error("Failed to load gallery", error);
			return { shishas: [], systems: [] };
		}),
	]);
	const { shishas, systems } = gallery;
	const groups = [
		{
			id: "standard",
			title: t("standard"),
			items: shishas.filter((shisha) => shisha.type === "standard"),
		},
		{
			id: "exclusive",
			title: t("exclusive"),
			items: shishas.filter((shisha) => shisha.type === "exclusive"),
		},
		{ id: "hms", title: t("systems"), items: systems },
	].filter((group) => group.items.length > 0);
	const hasNavigation = groups.length > 1;

	return (
		<section
			id="gallery"
			aria-labelledby="gallery-title"
			className="site-container flex scroll-mt-(--header-height) flex-col gap-6 pt-8 md:pt-12"
		>
			<h1
				id="gallery-title"
				className="text-4xl font-semibold tracking-tight md:text-5xl"
			>
				{t("title")}
			</h1>
			{groups.length === 0 ? (
				<p className="text-muted-foreground">{t("empty")}</p>
			) : (
				<div
					className={cn(
						"grid min-w-0 items-start gap-6",
						hasNavigation &&
							"lg:grid-cols-[minmax(11rem,1fr)_minmax(0,3fr)] lg:gap-8",
					)}
				>
					{hasNavigation && (
						<MenuNav
							ariaLabel={t("navigationLabel")}
							chooserLabel={tMenu("categories")}
							sections={groups.map(({ id, title }) => ({ id, label: title }))}
						/>
					)}
					<div className="flex min-w-0 flex-col gap-9 md:gap-12">
						{groups.map((group) => (
							<GalleryGroup
								key={group.id}
								{...group}
								hasNavigation={hasNavigation}
							/>
						))}
					</div>
				</div>
			)}
		</section>
	);
}

function GalleryGroup({
	id,
	title,
	items,
	hasNavigation,
}: {
	id: string;
	title: string;
	items: (ShishaResource | HeatManagementSystemResource)[];
	hasNavigation: boolean;
}) {
	const t = useTranslations("Landing.gallery");
	const closeLabel = t("closeImage");

	return (
		<section
			id={id}
			aria-labelledby={`${id}-title`}
			tabIndex={-1}
			className={cn(
				"grid items-start gap-3 md:gap-4",
				hasNavigation
					? "scroll-mt-[calc(var(--header-height)+3.5rem)] lg:scroll-mt-[calc(var(--header-height)+1rem)]"
					: "scroll-mt-[calc(var(--header-height)+1rem)]",
			)}
		>
			<h2
				id={`${id}-title`}
				className="text-xl font-semibold tracking-tight text-balance wrap-anywhere md:text-2xl"
			>
				{title}
			</h2>
			<ul
				role="list"
				className="grid items-start gap-x-4 gap-y-6 min-[320px]:grid-cols-2 md:grid-cols-3 lg:gap-x-6 xl:grid-cols-4"
			>
				{items.map(({ id, name, image_url, description }) => (
					<li key={id} className="min-w-0 space-y-2">
						{image_url && (
							<GalleryImage
								src={image_url}
								name={name}
								openLabel={t("openImage", { name })}
								closeLabel={closeLabel}
							/>
						)}
						<div className="space-y-1">
							<h3 className="leading-snug font-medium text-pretty wrap-anywhere">
								{name}
							</h3>
							{description && (
								<p className="wrap-anywhere text-sm text-muted-foreground">
									{description}
								</p>
							)}
						</div>
					</li>
				))}
			</ul>
		</section>
	);
}
