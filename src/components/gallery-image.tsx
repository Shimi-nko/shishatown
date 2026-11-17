"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Maximize2Icon, XIcon } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function GalleryImage({ src, name }: { src: string; name: string }) {
	const t = useTranslations("Landing.gallery");
	const [open, setOpen] = useState(false);

	return (
		<Dialog.Root open={open} onOpenChange={setOpen}>
			<Dialog.Trigger
				aria-label={t("openImage", { name })}
				className="relative block aspect-square w-full cursor-zoom-in overflow-hidden rounded-2xl bg-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
			>
				<Image
					src={src}
					alt=""
					fill
					sizes="(min-width: 80rem) calc((100vw - 11.75rem) / 4), (min-width: 64rem) calc((100vw - 10.5rem) / 3), (min-width: 48rem) calc((100vw - 9.25rem) / 2), (min-width: 40rem) calc((100vw - 4.25rem) / 2), calc(100vw - 3rem)"
					className="object-contain"
				/>
				<span className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-lg border border-border bg-background text-foreground">
					<Maximize2Icon aria-hidden className="size-4" />
				</span>
			</Dialog.Trigger>
			<Dialog.Portal>
				<Dialog.Backdrop className="fixed inset-0 z-50 bg-black/80" />
				<Dialog.Popup
					className="fixed inset-4 z-50 mx-auto flex max-w-7xl flex-col gap-3 text-white"
					onClick={(event) => {
						if (
							event.target instanceof Element &&
							event.target.closest("button")
						)
							return;
						const image = event.currentTarget.querySelector("img");
						if (!image?.naturalWidth) {
							setOpen(false);
							return;
						}
						const rect = image.getBoundingClientRect();
						// object-contain leaves transparent space inside the image element.
						const scale = Math.min(
							rect.width / image.naturalWidth,
							rect.height / image.naturalHeight,
						);
						const width = image.naturalWidth * scale;
						const height = image.naturalHeight * scale;
						const left = rect.left + (rect.width - width) / 2;
						const top = rect.top + (rect.height - height) / 2;
						if (
							event.clientX < left ||
							event.clientX > left + width ||
							event.clientY < top ||
							event.clientY > top + height
						) {
							setOpen(false);
						}
					}}
				>
					<div className="flex shrink-0 items-center justify-between gap-4">
						<Dialog.Title className="line-clamp-2 wrap-anywhere text-lg font-medium">
							{name}
						</Dialog.Title>
						<Dialog.Close
							aria-label={t("closeImage")}
							render={
								<Button variant="secondary" size="icon" className="size-11" />
							}
						>
							<XIcon aria-hidden className="size-5" />
						</Dialog.Close>
					</div>
					<div className="relative min-h-0 flex-1">
						<Image
							src={src}
							alt={name}
							fill
							loading="eager"
							sizes="(min-width: 82rem) 80rem, calc(100vw - 2rem)"
							className="object-contain"
						/>
					</div>
				</Dialog.Popup>
			</Dialog.Portal>
		</Dialog.Root>
	);
}
