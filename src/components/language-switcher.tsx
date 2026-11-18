"use client";

import { Check, Languages } from "lucide-react";
import { useLocale } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getPathname, usePathname } from "@/i18n/navigation";
import type { routing } from "@/i18n/routing";

type Locale = (typeof routing.locales)[number];

const LOCALES: Record<Locale, string> = {
	sk: "SK",
	en: "EN",
	de: "DE",
	ru: "RU",
	uk: "UK",
};

function getMenuCategoryId(hash: string) {
	try {
		const target = document.getElementById(decodeURIComponent(hash.slice(1)));
		return target?.closest("[data-menu-category]")?.id;
	} catch {
		return undefined;
	}
}

export function LanguageSwitcher({
	label,
	languages,
}: {
	label: string;
	languages: { locale: Locale; name: string }[];
}) {
	const locale = useLocale() as Locale;
	const pathname = usePathname();
	const [isPending, setPending] = useState(false);

	const change = (loc: Locale) => {
		if (loc === locale) return;
		setPending(true);
		const { search, hash } = window.location;
		const categoryId =
			pathname === "/menu" ? getMenuCategoryId(hash) : undefined;
		const href = getPathname({
			href: categoryId ? `/menu/${categoryId}` : pathname,
			locale: loc,
		});
		window.location.replace(`${href}${search}${categoryId ? "" : hash}`);
	};

	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				render={
					<Button
						variant="outline"
						aria-busy={isPending}
						aria-label={label}
						className="gap-2 max-md:min-h-11"
					>
						<Languages className="size-4" />
						<span className="font-medium">{LOCALES[locale]}</span>
					</Button>
				}
			/>
			<DropdownMenuContent align="end" className="min-w-[10rem]">
				{languages.map(({ locale: loc, name }) => {
					const active = loc === locale;
					return (
						<DropdownMenuItem
							key={loc}
							onClick={() => change(loc)}
							className="justify-between"
						>
							<span>{name}</span>
							{active && <Check className="size-4" />}
						</DropdownMenuItem>
					);
				})}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
