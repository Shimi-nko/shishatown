import { ArrowRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import { unstable_rethrow } from "next/navigation";
import { useTranslations } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import logoImage from "@/assets/logo.png";
import { LanguageSwitcher } from "@/components/language-switcher";
import { MobileNav, type MobileNavProps } from "@/components/mobile-nav";
import { ModeToggle } from "@/components/mode-toggle";
import { SiteMenuTrigger, SiteNavLink } from "@/components/site-nav-controls";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { getMenuWithSlugs } from "@/lib/menu";
import { priceListEnabled } from "@/lib/price-list";

const topNav = [
	{ key: "gallery", href: "/gallery" },
	{ key: "contact", href: "#contact" },
] as const;
// Hookahs, Alcohol, and Snacks. Category IDs are shared across locales.
const menuShortcutIds = [1, 3, 9];

function Logo() {
	return (
		<SiteNavLink href="/" className="shrink-0 rounded-full">
			<Image
				src={logoImage}
				alt="Shisha Town"
				height={40}
				loading="eager"
				placeholder="blur"
				className="h-10 w-auto"
			/>
		</SiteNavLink>
	);
}

function MenuDropdown({ categories }: Pick<MobileNavProps, "categories">) {
	const t = useTranslations("Landing.nav");
	const tMenu = useTranslations("Menu");
	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				render={
					<SiteMenuTrigger className="site-nav-item group -mx-2 inline-flex min-h-11 items-center gap-1 rounded-md px-2 aria-expanded:text-brand-accent">
						{t("menu")}
						<ChevronDown
							aria-hidden
							className="size-4 group-aria-expanded:rotate-180"
						/>
					</SiteMenuTrigger>
				}
			/>
			<DropdownMenuContent className="w-60 space-y-1 p-1.5">
				<DropdownMenuItem
					className="min-h-11 cursor-pointer justify-between gap-3 bg-brand-accent/10 px-3 py-2 font-semibold text-brand-accent focus:bg-brand-accent/15 focus:text-brand-accent"
					render={
						<SiteNavLink href="/menu">
							<span className="wrap-anywhere">{tMenu("fullMenu")}</span>
							<ArrowRight aria-hidden />
						</SiteNavLink>
					}
				/>
				{categories.map((category) => (
					<DropdownMenuItem
						key={category.id}
						className="min-h-11 cursor-pointer wrap-anywhere px-3 py-2"
						render={
							<Link href={`/menu#${category.slug}`}>{category.name}</Link>
						}
					/>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}

export async function SiteHeader() {
	const [t, tA11y, tMenu, tLanguages, tTheme, menu] = await Promise.all([
		getTranslations("Landing.nav"),
		getTranslations("A11y"),
		getTranslations("Menu"),
		getTranslations("Languages"),
		getTranslations("Theme"),
		priceListEnabled
			? getLocale()
					.then(getMenuWithSlugs)
					.catch((error: unknown) => {
						unstable_rethrow(error);
						console.error("Failed to load menu navigation", error);
						return [];
					})
			: [],
	]);
	const categories = menu.map(({ id, name, slug }) => ({ id, name, slug }));
	const shortcuts = categories.filter(({ id }) => menuShortcutIds.includes(id));
	const dailyFlavours = { href: "/#daily-flavours", label: t("dailyFlavours") };
	const links = topNav.map(({ key, href }) => ({ href, label: t(key) }));
	const mobileLinks = [dailyFlavours];
	if (priceListEnabled) mobileLinks.push({ href: "/menu", label: t("menu") });
	mobileLinks.push(...links);
	const controls = (
		<>
			<LanguageSwitcher
				label={tA11y("changeLanguage")}
				languages={routing.locales.map((locale) => ({
					locale,
					name: tLanguages(locale),
				}))}
			/>
			<ModeToggle
				labels={{
					change: tTheme("change"),
					light: tTheme("light"),
					dark: tTheme("dark"),
					system: tTheme("system"),
				}}
			/>
		</>
	);
	return (
		<header className="@container sticky top-0 z-40 h-(--header-height) bg-background">
			<div className="site-container flex h-full items-center justify-between">
				<Logo />
				<nav className="hidden items-center gap-4 text-base @min-[48rem]:flex @min-[64rem]:gap-6">
					<Link
						href={dailyFlavours.href}
						className="site-nav-item inline-flex min-h-11 items-center hover:underline"
					>
						{dailyFlavours.label}
					</Link>
					{priceListEnabled && <MenuDropdown categories={shortcuts} />}
					{links.map(({ href, label }) => (
						<SiteNavLink
							key={href}
							href={href}
							className="site-nav-item inline-flex min-h-11 items-center hover:underline"
						>
							{label}
						</SiteNavLink>
					))}
					{controls}
				</nav>
				<MobileNav
					categories={categories}
					links={mobileLinks}
					categoriesLabel={tMenu("navigationLabel")}
					openLabel={tA11y("openNavigation")}
					closeLabel={tA11y("closeNavigation")}
				>
					{controls}
				</MobileNav>
			</div>
		</header>
	);
}
