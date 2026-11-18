import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
	locales: ["sk", "en", "de", "ru", "uk"],
	defaultLocale: "sk",
	localePrefix: "as-needed",
	localeDetection: false,
	localeCookie: false,
	alternateLinks: false,
});
