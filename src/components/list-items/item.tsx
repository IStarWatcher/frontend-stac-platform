import type { Item } from "@/api/generated/model";
import ValueListItem from "./value";

export default function ItemListItem({
  item,
  hovered,
  setHovered,
}: {
  item: Item;
  hovered: Item | undefined;
  setHovered: (item: Item | undefined) => void;
}) {
  return (
    <ValueListItem
      value={item}
      isHovered={item.id === hovered?.id}
      onMouseEnter={() => setHovered(item)}
      onMouseLeave={() => {
        if (hovered?.id === item.id) setHovered(undefined);
      }}
    />
  );
}
