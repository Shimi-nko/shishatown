"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type MenuNavProps = {
	sections: { id: string; label: string }[];
	ariaLabel: string;
	chooserLabel: string;
};

export function MenuNav({ sections, ariaLabel, chooserLabel }: MenuNavProps) {
	const [activeId, setActiveId] = useState(sections[0]?.id);
	const navRef = useRef<HTMLElement>(null);
	const mobileNavRef = useRef<HTMLDivElement>(null);
	const selectedHeadingRef = useRef<HTMLElement>(null);
	const current = sections.find(({ id }) => id === activeId) ?? sections[0];

	useEffect(() => {
		const nav = navRef.current;
		if (!nav) return;

		const targets = sections
			.map(({ id }) => document.getElementById(id))
			.filter((element) => element !== null);
		const updateActive = () => {
			const atBottom =
				Math.ceil(window.scrollY + window.innerHeight) >=
				document.documentElement.scrollHeight;
			const offset =
				Number.parseFloat(getComputedStyle(nav).top) +
				(mobileNavRef.current?.offsetHeight ?? 0) +
				24;
			const active = atBottom
				? targets.at(-1)
				: (targets.findLast(
						(element) => element.getBoundingClientRect().top <= offset,
					) ?? targets[0]);
			if (active) setActiveId(active.id);
		};
		updateActive();
		window.addEventListener("scroll", updateActive, { passive: true });
		window.addEventListener("resize", updateActive);
		return () => {
			window.removeEventListener("scroll", updateActive);
			window.removeEventListener("resize", updateActive);
		};
	}, [sections]);

	if (!current) return null;

	return (
		<nav
			ref={navRef}
			aria-label={ariaLabel}
			className="sticky top-(--header-height) z-20 -mx-(--site-gutter) border-b border-border bg-background px-(--site-gutter) lg:top-[calc(var(--header-height)+1rem)] lg:mx-0 lg:max-h-[calc(100dvh-var(--header-height)-2rem)] lg:overflow-y-auto lg:border-b-0 lg:bg-transparent lg:px-0 lg:pe-4"
		>
			<div ref={mobileNavRef} className="flex min-w-0 items-center lg:hidden">
				<DropdownMenu modal={false}>
					<DropdownMenuTrigger
						render={
							<Button
								variant="ghost"
								className="-ms-2 h-11 min-w-0 max-w-full justify-start gap-2 px-2"
							>
								<span className="shrink-0">{chooserLabel}</span>
								<ChevronDown
									aria-hidden
									className="size-4 text-muted-foreground"
								/>
								<span className="min-w-0 truncate text-brand-accent">
									{current.label}
								</span>
							</Button>
						}
					/>
					<DropdownMenuContent
						alignOffset={8}
						className="w-72 max-w-[calc(100vw-var(--site-gutter)-var(--site-gutter))]"
						finalFocus={() => {
							const heading = selectedHeadingRef.current;
							selectedHeadingRef.current = null;
							return heading ?? true;
						}}
					>
						{sections.map(({ id, label }) => (
							<DropdownMenuItem
								key={id}
								className="min-h-11 cursor-pointer wrap-anywhere px-3 text-base aria-[current=location]:underline"
								render={
									<a
										href={`#${id}`}
										aria-current={current.id === id ? "location" : undefined}
										onClick={(event) => {
											if (
												!event.metaKey &&
												!event.ctrlKey &&
												!event.shiftKey &&
												!event.altKey
											) {
												selectedHeadingRef.current =
													document.getElementById(id);
											}
										}}
									>
										{label}
									</a>
								}
							/>
						))}
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
			<div className="hidden lg:block">
				<p className="px-2 pb-2 text-sm font-semibold">{chooserLabel}</p>
				<ul>
					{sections.map(({ id, label }) => (
						<li key={id}>
							<a
								href={`#${id}`}
								aria-current={current.id === id ? "location" : undefined}
								className="flex min-h-8 items-center rounded-md px-2 py-1.5 text-sm leading-tight wrap-anywhere text-muted-foreground outline-offset-[-2px] hover:text-foreground aria-[current=location]:font-medium aria-[current=location]:text-brand-accent aria-[current=location]:underline aria-[current=location]:underline-offset-4"
							>
								{label}
							</a>
						</li>
					))}
				</ul>
			</div>
		</nav>
	);
}
