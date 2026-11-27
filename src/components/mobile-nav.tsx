"use client";

import type { MenuCategoryResource } from "@client/client.schemas";
import { ChevronDown, Menu, X } from "lucide-react";
import { type ReactNode, useState } from "react";
import { SiteNavLink } from "@/components/site-nav-controls";
import { Button } from "@/components/ui/button";
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetTitle,
	SheetTrigger,
} from "@/components/ui/sheet";
import { Link } from "@/i18n/navigation";

export type MobileNavProps = {
	categories: (Pick<MenuCategoryResource, "id" | "name"> & { slug: string })[];
	links: { href: string; label: string }[];
	categoriesLabel: string;
	openLabel: string;
	closeLabel: string;
	children: ReactNode;
};

export function MobileNav({
	categories,
	links,
	categoriesLabel,
	openLabel,
	closeLabel,
	children,
}: MobileNavProps) {
	const [open, setOpen] = useState(false);
	const close = () => setOpen(false);

	return (
		<Sheet open={open} onOpenChange={setOpen}>
			<SheetTrigger
				render={
					<Button
						variant="outline"
						size="icon"
						aria-label={openLabel}
						className="-my-1.5 size-11 @min-[48rem]:hidden"
					>
						<Menu className="size-5" />
					</Button>
				}
			/>
			<SheetContent side="right" showCloseButton={false} className="gap-3">
				<SheetTitle className="sr-only">Shisha Town</SheetTitle>
				<div className="flex shrink-0 justify-end px-4 pt-3">
					<SheetClose
						render={
							<Button
								variant="ghost"
								size="icon"
								className="size-11"
								aria-label={closeLabel}
							>
								<X className="size-5" />
							</Button>
						}
					/>
				</div>
				<nav className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto overscroll-contain px-4 py-1">
					{links.map(({ href, label }) => (
						<SiteNavLink
							key={href}
							href={href}
							onClick={close}
							className="site-nav-item rounded-md px-3 py-3 text-lg font-medium hover:bg-muted"
						>
							{label}
						</SiteNavLink>
					))}
					{categories.length > 0 && (
						<details className="group">
							<summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 rounded-md px-3 py-2 text-base hover:bg-muted [&::-webkit-details-marker]:hidden">
								{categoriesLabel}
								<ChevronDown
									aria-hidden
									className="size-4 shrink-0 group-open:rotate-180"
								/>
							</summary>
							<div className="ms-3 flex flex-col gap-1 border-s border-border ps-3">
								{categories.map((category) => (
									<Link
										key={category.id}
										href={`/menu#${category.slug}`}
										onClick={close}
										className="flex min-h-11 items-center rounded-md px-3 py-2 text-base text-foreground/80 hover:bg-muted"
									>
										{category.name}
									</Link>
								))}
							</div>
						</details>
					)}
				</nav>
				<div className="flex shrink-0 items-center gap-3 border-t border-border px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
					{children}
				</div>
			</SheetContent>
		</Sheet>
	);
}
