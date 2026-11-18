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
				<ul role="list" className="space-y-4">
					{category.items.map((item) => (
						<MenuItemRow key={item.id} item={item} />
					))}
				</ul>
			)}
			{category.children?.map((child) => (
				<div key={child.id} className="flex flex-col gap-2">
					<h3 className="text-sm font-semibold text-muted-foreground">
						{child.name}
					</h3>
					<MenuCategoryContent category={child} />
				</div>
			))}
		</div>
	);
}
