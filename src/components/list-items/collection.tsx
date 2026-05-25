import ValueListItem from "./value";
import type { Collection } from "@/api/generated/model";

export default function CollectionListItem({
  collection,
  hovered,
  setHovered,
}: {
  collection: Collection;
  hovered: Collection | undefined;
  setHovered: (collection: Collection | undefined) => void;
}) {
  return (
    <ValueListItem
      value={collection}
      isHovered={collection.id === hovered?.id}
      onMouseEnter={() => setHovered(collection)}
      onMouseLeave={() => {
        if (hovered?.id === collection.id) setHovered(undefined);
      }}
    />
  );
}
