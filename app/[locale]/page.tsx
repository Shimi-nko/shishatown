import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { unstable_rethrow } from "next/navigation";
import { connection } from "next/server";
import { getTranslations } from "next-intl/server";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { getDailyMenu } from "@/lib/daily-menu";
import { getGallery } from "@/lib/gallery";
import { directionsUrl } from "@/lib/location";
import { getMenuWithSlugs } from "@/lib/menu";
import { getPageMetadata } from "@/lib/metadata";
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
const photoColumn = "md:w-full md:max-w-76 md:justify-self-center";

export default async function Home({ params }: Props) {
	await connection();
	const { locale } = await params;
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
		getMenuWithSlugs(locale).catch((error: unknown) => {
			unstable_rethrow(error);
			console.error("Failed to load homepage shisha prices", error);
			return [];
		}),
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
					"site-container grid items-center gap-6 pt-9 sm:gap-8 sm:pt-12 lg:pt-14",
					model?.image_url && homeColumns,
				)}
			>
				<div className="min-w-0">
					<h1
						id="home-title"
						className="max-w-[20ch] text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.08] font-semibold tracking-tight text-balance wrap-anywhere"
					>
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
							className="inline-flex min-h-11 items-center py-2 text-sm font-medium text-brand-accent underline decoration-current/45 underline-offset-4 hover:decoration-current"
						>
							{t("hero.secondaryCta")}
						</a>
					</div>
					<a
						href={directionsUrl}
						target="_blank"
						rel="noopener noreferrer"
						aria-label={`${t("footer.directions")} · Google Maps`}
						className="mt-1 inline-flex min-h-11 items-center gap-1 rounded-sm text-sm font-medium underline decoration-current/45 underline-offset-4 hover:decoration-current"
					>
						{t("footer.directions")}
						<ArrowUpRight className="size-3.5 shrink-0" aria-hidden />
					</a>
				</div>
				{model?.image_url && (
					<figure
						className={cn("w-full max-w-56 justify-self-center", photoColumn)}
					>
						<div className="relative aspect-[5/8] overflow-hidden rounded-xl">
							<Image
								src={model.image_url}
								alt=""
								fill
								sizes="(min-width: 48rem) 19rem, 14rem"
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
				className="site-container mt-12 scroll-mt-[calc(var(--header-height)+1.25rem)] sm:mt-16"
			>
				<div className="grid overflow-hidden rounded-xl bg-card text-card-foreground lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
					<header className="min-w-0 bg-brand-accent p-5 text-brand-accent-foreground sm:p-7 lg:p-8">
						<h2
							id="daily-flavours-title"
							className="text-4xl leading-[1.05] font-semibold tracking-tight text-balance wrap-anywhere sm:text-5xl"
						>
							{t("nav.dailyFlavours")}
						</h2>
						{dailyMenu && (
							<time
								dateTime={dailyMenu.date}
								className="mt-3 block text-sm font-medium"
							>
								{new Intl.DateTimeFormat(locale, {
									dateStyle: "long",
									timeZone: "UTC",
								}).format(new Date(dailyMenu.date))}
							</time>
						)}
					</header>
					<div className="min-w-0 px-5 py-4 sm:px-7 sm:py-6 lg:px-8">
						{dailyMenu ? (
							<>
								{typeof dailyMenu.description === "string" &&
									dailyMenu.description.trim() && (
										<p className="mb-4 max-w-[70ch] text-pretty wrap-anywhere text-muted-foreground">
											{dailyMenu.description}
										</p>
									)}
								<ul role="list" className="grid gap-x-6 sm:grid-cols-2">
									{dailyMenu.flavours.map(({ id, name, marketing_name }) => (
										<li
											key={id}
											className="min-w-0 py-2.5 leading-snug font-medium wrap-anywhere sm:text-lg"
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
					className="site-container mt-12 scroll-mt-[calc(var(--header-height)+1.25rem)] sm:mt-16"
				>
					<h2
						id="shisha-selection-title"
						className="text-3xl leading-tight font-semibold tracking-tight text-pretty sm:text-4xl"
					>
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
										className="flex min-h-11 items-center gap-2 rounded-sm py-1 leading-snug font-semibold text-brand-accent underline decoration-current/45 underline-offset-4 hover:decoration-current"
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
							className="mt-2 inline-flex min-h-11 items-center rounded-sm py-2 text-sm font-medium underline decoration-current/45 underline-offset-4 hover:decoration-current"
						>
							{t("services.menuLink")}
						</Link>
					)}
				</section>
			)}
		</>
	);
}
