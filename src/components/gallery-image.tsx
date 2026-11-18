"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Maximize2Icon, XIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function GalleryImage({
	src,
	name,
	openLabel,
	closeLabel,
}: {
	src: string;
	name: string;
	openLabel: string;
	closeLabel: string;
}) {
	const [aspectRatio, setAspectRatio] = useState(5 / 8);
	const photoWidth = `min(80rem, calc(100vw - 2rem), calc(max(2rem, 100dvh - 6rem) * ${aspectRatio}))`;

	function readAspectRatio(image: HTMLImageElement) {
		if (image.naturalHeight) {
			setAspectRatio(image.naturalWidth / image.naturalHeight);
		}
	}

	return (
		<Dialog.Root>
			<Dialog.Trigger
				aria-label={openLabel}
				className="group relative block aspect-[5/8] w-full cursor-zoom-in overflow-hidden rounded-xl bg-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
			>
				<Image
					src={src}
					alt=""
					fill
					sizes="(min-width: 84rem) 14rem, (min-width: 80rem) 17vw, (min-width: 64rem) 24vw, (min-width: 48rem) 30vw, (min-width: 320px) 44vw, calc(100vw - 2.5rem)"
					className="object-contain"
					onLoad={(event) => readAspectRatio(event.currentTarget)}
				/>
				<span className="absolute right-2 bottom-2 grid size-8 place-items-center rounded-lg border border-border bg-background text-foreground transition-colors group-hover:text-brand-accent sm:right-3 sm:bottom-3 sm:size-9">
					<Maximize2Icon aria-hidden className="size-4" />
				</span>
			</Dialog.Trigger>
			<Dialog.Portal>
				<Dialog.Backdrop className="fixed inset-0 z-50 bg-black/80" />
				<Dialog.Popup
					className="fixed top-1/2 left-1/2 z-50 flex -translate-x-1/2 -translate-y-1/2 flex-col gap-3 text-white"
					style={{ width: photoWidth }}
				>
					<div className="flex shrink-0 items-center justify-between gap-4">
						<Dialog.Title className="line-clamp-2 leading-tight wrap-anywhere font-medium">
							{name}
						</Dialog.Title>
						<Dialog.Close
							aria-label={closeLabel}
							render={
								<Button variant="secondary" size="icon" className="size-11" />
							}
						>
							<XIcon aria-hidden className="size-5" />
						</Dialog.Close>
					</div>
					<div
						className="relative overflow-hidden rounded-xl bg-black/30"
						style={{ aspectRatio }}
					>
						<Image
							src={src}
							alt={name}
							fill
							loading="eager"
							sizes={photoWidth}
							className="object-contain"
							onLoad={(event) => readAspectRatio(event.currentTarget)}
						/>
					</div>
				</Dialog.Popup>
			</Dialog.Portal>
		</Dialog.Root>
	);
}
