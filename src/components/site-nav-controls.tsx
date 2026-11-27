"use client";

import type { ComponentProps } from "react";
import { Link, usePathname } from "@/i18n/navigation";

export function SiteNavLink({ href, ...props }: ComponentProps<typeof Link>) {
	const pathname = usePathname();
	return (
		<Link
			{...props}
			href={href}
			aria-current={href === pathname ? "page" : undefined}
		/>
	);
}

export function SiteMenuTrigger(props: ComponentProps<"button">) {
	const pathname = usePathname();
	return (
		<button
			{...props}
			type="button"
			aria-current={pathname === "/menu" ? "page" : undefined}
		/>
	);
}
