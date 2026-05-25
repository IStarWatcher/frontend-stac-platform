import type { StacValue } from "@/lib";
import { useStore } from "@/store";
import { getStacTitle } from "@/utils/stac";
import { Link, List } from "@chakra-ui/react";

export default function ValueListItem({
  value,
  isHovered = false,
  onMouseEnter,
  onMouseLeave,
}: {
  value: StacValue;
  isHovered?: boolean;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}) {

  const setSelectedItemId = useStore((store) => store.setSelectedItemId)
  return (
    <List.Item
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      fontWeight={isHovered ? "bolder" : "normal"}
      truncate
    >
      <Link
        href="#"
        onClick={(e) => {
          e.preventDefault();
          setSelectedItemId('id' in value ? value.id : '')
        }}
      >
        {getStacTitle(value)}
      </Link>
    </List.Item>
  );
}
