import type { MenuCategoryResource } from "@client/client.schemas";
import { MenuItemRow } from "@/components/menu-item-row";

export function MenuCategoryContent({
	category,
}: {
	category: MenuCategoryResource;
}) {
	return (
		<div className="flex flex-col gap-6">
			{!!category.items?.length && (
				<ul className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 text-card-foreground">
					{category.items.map((item) => (
						<MenuItemRow key={item.id} item={item} />
					))}
				</ul>
			)}
			{category.children?.map((child) => (
				<div key={child.id} className="flex flex-col gap-2">
					<h3 className="text-sm font-semibold uppercase tracking-widest text-foreground/50">
						{child.name}
					</h3>
					<MenuCategoryContent category={child} />
				</div>
			))}
		</div>
	);
}
