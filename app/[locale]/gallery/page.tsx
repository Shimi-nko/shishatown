import type {
	HeatManagementSystemResource,
	ShishaResource,
} from "@client/client.schemas";
import { unstable_rethrow } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { GalleryImage } from "@/components/gallery-image";
import { MenuNav } from "@/components/menu-nav";
import { getGallery } from "@/lib/gallery";

export default async function GalleryPage({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);
	const [t, gallery] = await Promise.all([
		getTranslations({ locale, namespace: "Landing.gallery" }),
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

	return (
		<section
			id="gallery"
			aria-labelledby="gallery-title"
			className="flex scroll-mt-(--header-height) flex-col gap-8 px-6 py-8 md:gap-10 md:px-16 md:py-12"
		>
			<h1
				id="gallery-title"
				className="text-3xl font-medium tracking-tight md:text-4xl"
			>
				{t("title")}
			</h1>
			{groups.length > 0 && (
				<MenuNav
					ariaLabel={t("navigationLabel")}
					sections={groups.map(({ id, title }) => ({ id, label: title }))}
				/>
			)}
			{groups.map((group) => (
				<GalleryGroup key={group.id} {...group} />
			))}
			{groups.length === 0 && (
				<p className="text-muted-foreground">{t("empty")}</p>
			)}
		</section>
	);
}

function GalleryGroup({
	id,
	title,
	items,
}: {
	id: string;
	title: string;
	items: (ShishaResource | HeatManagementSystemResource)[];
}) {
	return (
		<section
			id={id}
			className="space-y-4 scroll-mt-[calc(var(--header-height)+4.5rem)]"
		>
			<h2 className="text-xl font-medium tracking-tight md:text-2xl">
				{title}
			</h2>
			<ul
				role="list"
				className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
			>
				{items.map(({ id, name, image_url, description }) => (
					<li key={id} className="min-w-0 space-y-3">
						{image_url && <GalleryImage src={image_url} name={name} />}
						<div className="space-y-1">
							<h3 className="wrap-anywhere font-medium">{name}</h3>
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
