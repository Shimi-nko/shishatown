import type { MenuItemResource, ShishaType } from "@client/client.schemas";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { shishaTierByMenuItemId } from "@/lib/shisha-tiers";

function GalleryModelLink({
	tier,
	section,
}: {
	tier: string;
	section: ShishaType;
}) {
	const t = useTranslations("Menu");
	return (
		<Link
			href={`/gallery#${section}`}
			className="self-start py-1 text-sm text-brand-accent underline decoration-current/45 underline-offset-4 hover:decoration-current max-md:flex max-md:min-h-11 max-md:items-center"
		>
			{t("viewModels", { tier })}
		</Link>
	);
}

export function MenuItemRow({ item }: { item: MenuItemResource }) {
	const gallerySection = shishaTierByMenuItemId[item.id];
	return (
		<li className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4">
			<div className="flex min-w-0 flex-col wrap-anywhere">
				<span className="font-medium">{item.name}</span>
				{item.size && (
					<span className="text-sm text-muted-foreground">{item.size}</span>
				)}
				{gallerySection && (
					<GalleryModelLink tier={item.name} section={gallerySection} />
				)}
			</div>
			<span className="font-medium tabular-nums whitespace-nowrap">
				{item.price} €
			</span>
		</li>
	);
}
