import type { Metadata } from "next";
import { headers } from "next/headers";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { ThemeProvider } from "@/components/theme-provider";
import { buttonVariants } from "@/components/ui/button";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import "./globals.css";

async function getNotFoundLocale() {
	const requested = (await headers()).get("x-next-intl-locale");
	return hasLocale(routing.locales, requested)
		? requested
		: routing.defaultLocale;
}

export async function generateMetadata(): Promise<Metadata> {
	const locale = await getNotFoundLocale();
	const t = await getTranslations({ locale, namespace: "NotFound" });
	return {
		title: t("title"),
		description: t("description"),
		icons: { icon: "/assets/favicon.png", apple: "/apple-touch-icon.png" },
	};
}

export default async function GlobalNotFound() {
	const locale = await getNotFoundLocale();
	const t = await getTranslations({ locale, namespace: "NotFound" });
	return (
		<html lang={locale} className="h-full antialiased" suppressHydrationWarning>
			<body className="min-h-full bg-background text-foreground">
				<ThemeProvider attribute="class" defaultTheme="system" enableSystem>
					<main className="site-container page-start space-y-4">
						<h1 className="page-title">{t("title")}</h1>
						<p className="text-muted-foreground">{t("description")}</p>
						<a
							href={getPathname({ href: "/", locale })}
							className={buttonVariants({ size: "lg", className: "min-h-11" })}
						>
							{t("home")}
						</a>
					</main>
				</ThemeProvider>
			</body>
		</html>
	);
}
