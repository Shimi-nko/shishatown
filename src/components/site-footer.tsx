import { Mail, MapPin, Phone } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { OpeningHours } from "@/components/opening-hours";
import { Link } from "@/i18n/navigation";
import { placeUrl } from "@/lib/location";
import { getSocialLinks } from "@/lib/social-links";

// lucide-react v1 removed brand icons — classic lucide glyphs inlined.
function FacebookIcon({ className }: { className?: string }) {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
			className={className}
			aria-hidden
		>
			<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
		</svg>
	);
}

function InstagramIcon({ className }: { className?: string }) {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
			className={className}
			aria-hidden
		>
			<rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
			<path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
			<line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
		</svg>
	);
}

const socialPlatforms = new Map<
	string,
	{ label: string; Icon?: typeof FacebookIcon }
>([
	["facebook", { label: "Facebook", Icon: FacebookIcon }],
	["instagram", { label: "Instagram", Icon: InstagramIcon }],
	["tiktok", { label: "TikTok" }],
	["youtube", { label: "YouTube" }],
]);

export async function SiteFooter() {
	const locale = await getLocale();
	const [t, socials] = await Promise.all([
		getTranslations({ locale, namespace: "Landing.footer" }),
		getSocialLinks(locale),
	]);
	return (
		<footer
			id="contact"
			className="mt-12 scroll-mt-(--header-height) border-t border-border bg-muted md:mt-16 in-[body:has(#home-hero)]:mt-8 in-[body:has(#home-hero)]:border-transparent in-[body:has(#home-hero)]:bg-background md:in-[body:has(#home-hero)]:mt-10"
		>
			<div className="site-container flex flex-col gap-8 py-8 md:gap-10 md:py-10">
				<div className="grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
					<Link
						href="/"
						className="w-fit text-2xl font-semibold tracking-tight underline-offset-4 hover:underline sm:col-span-2 lg:col-span-1"
					>
						Shisha Town
					</Link>
					<div className="flex flex-col gap-3">
						<h2 className="text-base font-semibold">{t("contactTitle")}</h2>
						<ul className="flex flex-col gap-2 text-sm text-muted-foreground">
							<li>
								<a
									href={placeUrl}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={`${t("address")} · Google Maps`}
									className="flex items-start gap-2 underline decoration-current/40 underline-offset-4 hover:decoration-current"
								>
									<MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
									<span>{t("address")}</span>
								</a>
							</li>
							<li>
								<a
									href="tel:+421948455534"
									className="flex items-center gap-2 hover:underline"
								>
									<Phone className="size-4 shrink-0" aria-hidden />
									<span>{t("phone")}</span>
								</a>
							</li>
							<li>
								<a
									href="mailto:info@shishatown.sk"
									className="flex items-center gap-2 hover:underline"
								>
									<Mail className="size-4 shrink-0" aria-hidden />
									<span>{t("email")}</span>
								</a>
							</li>
						</ul>
					</div>
					<div className="flex flex-col gap-3">
						<h2 className="text-base font-semibold">{t("hoursTitle")}</h2>
						<OpeningHours className="flex flex-col gap-2 text-sm text-muted-foreground tabular-nums" />
					</div>
				</div>
				<div className="flex flex-col gap-4 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between in-[body:has(#home-hero)]:border-transparent">
					<span className="text-sm text-muted-foreground">{t("rights")}</span>
					{socials.length > 0 && (
						<div className="flex flex-wrap items-center gap-3">
							{socials.map(({ platform, url }) => {
								const { label, Icon } = socialPlatforms.get(platform) ?? {
									label: platform,
								};
								return (
									<a
										key={`${platform}:${url}`}
										href={url}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={Icon ? label : undefined}
										className={`grid min-h-11 place-items-center rounded-lg text-sm text-muted-foreground transition-colors hover:bg-background hover:text-brand-accent ${Icon ? "w-11" : "px-2"}`}
									>
										{Icon ? <Icon className="size-4" /> : label}
									</a>
								);
							})}
						</div>
					)}
				</div>
			</div>
		</footer>
	);
}
