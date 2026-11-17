import { getLocale, getTranslations } from "next-intl/server";
import { getOpeningHours, groupOpeningHours } from "@/lib/opening-hours";

export async function OpeningHours({ className }: { className: string }) {
	const locale = await getLocale();
	const [t, hours] = await Promise.all([
		getTranslations("Landing.hours"),
		getOpeningHours(locale),
	]);
	if (hours.length === 0)
		return <p className={className}>{t("unavailable")}</p>;
	const weekday = new Intl.DateTimeFormat(locale, {
		weekday: "long",
		timeZone: "UTC",
	});
	// January 1, 2024 was Monday, matching the API's ISO weekday numbers.
	const dayName = (day: number) =>
		weekday.format(new Date(Date.UTC(2024, 0, day)));
	const time = new Intl.DateTimeFormat(locale, {
		hour: "numeric",
		minute: "2-digit",
		timeZone: "UTC",
	});
	const timeLabel = (value: string) =>
		time.format(new Date(`2024-01-01T${value}:00Z`));
	return (
		<dl className={className}>
			{groupOpeningHours(hours).map((entry) => (
				<div key={entry.day} className="flex flex-wrap gap-x-1">
					<dt className="font-medium">
						{dayName(entry.day)}
						{entry.lastDay !== entry.day && ` – ${dayName(entry.lastDay)}`}:
					</dt>
					<dd>
						{entry.is_closed
							? t("closed")
							: entry.opens_at && entry.closes_at
								? `${timeLabel(entry.opens_at)} – ${timeLabel(entry.closes_at)}`
								: t("unavailable")}
					</dd>
				</div>
			))}
		</dl>
	);
}
