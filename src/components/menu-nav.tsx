"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

type MenuNavProps = {
	sections: { id: string; label: string }[];
	ariaLabel: string;
};

export function MenuNav({ sections, ariaLabel }: MenuNavProps) {
	const [activeId, setActiveId] = useState(sections[0]?.id);
	const navRef = useRef<HTMLElement>(null);

	useEffect(() => {
		const targets = sections
			.map(({ id }) => document.getElementById(id))
			.filter((element) => element !== null);
		const updateActive = () => {
			const atBottom =
				Math.ceil(window.scrollY + window.innerHeight) >=
				document.documentElement.scrollHeight;
			const offset = (navRef.current?.getBoundingClientRect().bottom ?? 0) + 24;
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

	return (
		<nav
			ref={navRef}
			aria-label={ariaLabel}
			className="sticky top-(--header-height) z-20 -mx-6 border-b border-border/60 bg-background/90 backdrop-blur-sm md:-mx-16"
		>
			<ScrollArea className="w-full">
				<div className="flex w-max min-w-full gap-2 px-6 py-3 md:px-16">
					{sections.map(({ id, label }) => (
						<a
							key={id}
							href={`#${id}`}
							aria-current={activeId === id ? "true" : undefined}
							className={cn(
								"whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
								activeId === id
									? "border-brand-accent bg-brand-accent text-brand-accent-foreground"
									: "border-border text-foreground/70 hover:border-foreground/30 hover:text-foreground",
							)}
						>
							{label}
						</a>
					))}
				</div>
				<ScrollBar orientation="horizontal" className="invisible" />
			</ScrollArea>
		</nav>
	);
}
