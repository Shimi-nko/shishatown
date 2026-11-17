import type { MenuItemResource } from "@client/client.schemas";

export function MenuItemRow({ item }: { item: MenuItemResource }) {
	return (
		<li className="flex items-baseline gap-3 border-b border-dashed border-border/60 pb-3 last:border-b-0 last:pb-0">
			<div className="flex flex-col">
				<span className="font-medium">{item.name}</span>
				{item.size && (
					<span className="text-sm text-foreground/70">{item.size}</span>
				)}
			</div>
			<span className="flex-1" aria-hidden />
			<span className="font-medium tabular-nums whitespace-nowrap">
				{item.price} €
			</span>
		</li>
	);
}
