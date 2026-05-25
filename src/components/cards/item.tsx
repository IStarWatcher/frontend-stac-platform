import type { Item } from "@/api/generated/model";
import ValueCard from "./value";

export default function ItemCard({
  item,
  hovered,
  setHovered,
}: {
  item: Item;
  hovered: Item | undefined;
  setHovered: (item: Item | undefined) => void;
}) {
  const numberOfAssets = Object.keys(item.assets).length;

  return (
    <ValueCard
      value={item}
      isHovered={item.id === hovered?.id}
      onMouseEnter={() => setHovered(item)}
      onMouseLeave={() => {
        if (hovered?.id === item.id) setHovered(undefined);
      }}
      footer={numberOfAssets + " asset" + (numberOfAssets !== 1 ? "s" : "")}
    />
  );
}
