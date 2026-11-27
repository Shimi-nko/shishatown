import { useTranslations } from "next-intl";

export function CatalogStatus({
	message,
	unavailable,
}: {
	message: string;
	unavailable: boolean;
}) {
	const t = useTranslations("Landing.nav");

	return (
		<div className="max-w-[65ch] text-muted-foreground">
			<p>{message}</p>
			{unavailable && (
				<a
					href="#contact"
					className="text-action mt-1 inline-flex min-h-11 items-center text-brand-accent"
				>
					{t("contact")}
				</a>
			)}
		</div>
	);
}
