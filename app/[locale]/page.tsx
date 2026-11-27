import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { notFound, unstable_rethrow } from "next/navigation";
import { connection } from "next/server";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { getDailyMenu } from "@/lib/daily-menu";
import { getGallery } from "@/lib/gallery";
import { directionsUrl } from "@/lib/location";
import { getMenuWithSlugs } from "@/lib/menu";
import { getPageMetadata } from "@/lib/metadata";
import { priceListEnabled } from "@/lib/price-list";
import { shishaTierByMenuItemId } from "@/lib/shisha-tiers";
import { cn } from "@/lib/utils";

type Props = {
	params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
	return getPageMetadata("/", (await params).locale);
}

const homeColumns =
	"md:grid-cols-[minmax(0,1fr)_minmax(14rem,38%)] md:gap-x-10 lg:grid-cols-2 lg:gap-x-12";

export default async function Home({ params }: Props) {
	const { locale } = await params;
	if (!hasLocale(routing.locales, locale)) notFound();
	await connection();

	const [t, gallery, dailyMenu, menu] = await Promise.all([
		getTranslations({ locale, namespace: "Landing" }),
		getGallery(locale).catch((error: unknown) => {
			unstable_rethrow(error);
			console.error("Failed to load homepage equipment photo", error);
			return null;
		}),
		getDailyMenu(locale).catch((error: unknown) => {
			unstable_rethrow(error);
			console.error("Failed to load homepage daily menu", error);
			return undefined;
		}),
		priceListEnabled
			? getMenuWithSlugs(locale).catch((error: unknown) => {
					unstable_rethrow(error);
					console.error("Failed to load homepage shisha prices", error);
					return [];
				})
			: [],
	]);
	const exclusiveModels =
		gallery?.shishas.filter(
			(model) =>
				model?.type === "exclusive" &&
				model.image_url &&
				typeof model.name === "string" &&
				model.name.trim(),
		) ?? [];
	const model =
		exclusiveModels[Math.floor(Math.random() * exclusiveModels.length)];
	const shishaCategory = menu.find(({ items }) =>
		items?.some(({ id }) => shishaTierByMenuItemId[id]),
	);
	const offers = (["standard", "exclusive"] as const)
		.map((tier) => ({
			tier,
			hasModels: gallery?.shishas.some(({ type }) => type === tier),
			price: shishaCategory?.items?.find(
				({ id }) => shishaTierByMenuItemId[id] === tier,
			)?.price,
		}))
		.filter(({ hasModels, price }) => hasModels || price);

	return (
		<>
			<section
				id="home-hero"
				aria-labelledby="home-title"
				className={cn(
					"site-container page-start grid items-center gap-6 sm:gap-8",
					model?.image_url && homeColumns,
				)}
			>
				<div className="min-w-0">
					<h1 id="home-title" className="page-title max-w-[20ch] text-balance">
						{t("hero.title")}
					</h1>
					<p
						id="about"
						className="mt-4 max-w-[52ch] scroll-mt-(--header-height) text-base text-pretty text-muted-foreground sm:text-lg"
					>
						{t("hero.description")}
					</p>
					<p
						id="reservation-note"
						className="mt-5 max-w-[52ch] text-sm font-medium text-pretty"
					>
						{t("hero.reservationNote")}
					</p>
					<div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 sm:gap-x-5">
						<a
							href="tel:+421948455534"
							aria-label={`${t("hero.cta")} — ${t("footer.phone")}`}
							aria-describedby="reservation-note"
							className={cn(
								buttonVariants({ size: "lg" }),
								"h-auto min-h-11 max-w-full bg-brand-accent px-4 py-2.5 text-brand-accent-foreground whitespace-normal [a]:hover:bg-brand-accent/90",
							)}
						>
							{t("hero.cta")}
						</a>
						<a
							href="#daily-flavours"
							className="text-action inline-flex min-h-11 items-center py-2 text-sm text-brand-accent"
						>
							{t("hero.secondaryCta")}
						</a>
					</div>
					<a
						href={directionsUrl}
						target="_blank"
						rel="noopener noreferrer"
						aria-label={`${t("footer.directions")} · Google Maps`}
						className="text-action mt-1 inline-flex min-h-11 items-center gap-1 rounded-sm text-sm"
					>
						{t("footer.directions")}
						<ArrowUpRight className="size-3.5 shrink-0" aria-hidden />
					</a>
				</div>
				{model?.image_url && (
					<figure className="w-full max-w-40 justify-self-center sm:max-w-56 md:max-w-64">
						<div className="photo-frame relative aspect-[5/8]">
							<Image
								src={model.image_url}
								alt=""
								fill
								sizes="(min-width: 48rem) 16rem, (min-width: 40rem) 14rem, 10rem"
								className="object-contain"
								loading="eager"
								fetchPriority="high"
							/>
						</div>
						<figcaption className="mt-3 text-sm wrap-anywhere text-muted-foreground">
							<span className="block font-medium text-foreground">
								{model.name}
							</span>
							{t("hero.exclusiveHookah")}
						</figcaption>
					</figure>
				)}
			</section>

			<section
				id="daily-flavours"
				aria-labelledby="daily-flavours-title"
				className="site-container site-section-gap scroll-mt-[calc(var(--header-height)+1.25rem)]"
			>
				<div className="grid gap-4 rounded-xl bg-card p-5 text-card-foreground sm:p-7 lg:p-8">
					<header className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
						<h2 id="daily-flavours-title" className="section-title">
							{t("nav.dailyFlavours")}
						</h2>
						{dailyMenu && (
							<time
								dateTime={dailyMenu.date}
								className="text-sm font-medium text-muted-foreground"
							>
								{new Intl.DateTimeFormat(locale, {
									dateStyle: "long",
									timeZone: "UTC",
								}).format(new Date(dailyMenu.date))}
							</time>
						)}
					</header>
					<div className="min-w-0">
						{dailyMenu ? (
							<>
								{typeof dailyMenu.description === "string" &&
									dailyMenu.description.trim() && (
										<p className="mb-4 max-w-[70ch] text-pretty wrap-anywhere text-muted-foreground">
											{dailyMenu.description}
										</p>
									)}
								<ul role="list" className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
									{dailyMenu.flavours.map(({ id, name, marketing_name }) => (
										<li
											key={id}
											className="min-w-0 py-1 leading-snug font-medium wrap-anywhere"
										>
											{(typeof marketing_name === "string" &&
												marketing_name.trim()) ||
												name}
										</li>
									))}
								</ul>
							</>
						) : (
							<p className="max-w-[52ch] text-pretty text-muted-foreground">
								{t(
									dailyMenu === null
										? "dailyFlavours.empty"
										: "dailyFlavours.unavailable",
								)}
							</p>
						)}
					</div>
				</div>
			</section>

			{offers.length > 0 && (
				<section
					id="menu"
					aria-labelledby="shisha-selection-title"
					className="site-container site-section-gap scroll-mt-[calc(var(--header-height)+1.25rem)]"
				>
					<h2 id="shisha-selection-title" className="section-title">
						{t("services.title")}
					</h2>
					<ul
						role="list"
						className="mt-4 grid max-w-3xl gap-x-10 gap-y-2 md:grid-cols-2"
					>
						{offers.map(({ tier, hasModels, price }) => (
							<li
								key={tier}
								className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 py-1"
							>
								{hasModels ? (
									<Link
										href={`/gallery#${tier}`}
										className="text-action flex min-h-11 items-center gap-2 rounded-sm py-1 leading-snug font-semibold text-brand-accent"
									>
										<span className="wrap-anywhere">
											{t(`gallery.${tier}`)}
										</span>
										<ArrowRight className="size-4 shrink-0" aria-hidden />
									</Link>
								) : (
									<p className="py-2.5 leading-snug font-semibold wrap-anywhere">
										{t(`gallery.${tier}`)}
									</p>
								)}
								{price && (
									<p className="leading-snug font-medium tabular-nums whitespace-nowrap">
										{price} €
									</p>
								)}
							</li>
						))}
					</ul>
					{shishaCategory && (
						<Link
							href={`/menu#${encodeURIComponent(shishaCategory.slug)}`}
							className="text-action mt-2 inline-flex min-h-11 items-center rounded-sm py-2 text-sm"
						>
							{t("services.menuLink")}
						</Link>
					)}
				</section>
			)}
		</>
	);
}
