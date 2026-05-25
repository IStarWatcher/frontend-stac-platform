import { useState } from "react";
import ValueListItem from "./value";
import type { LandingPage } from "@/api/generated/model";

export default function CatalogListItem({ catalog }: { catalog: LandingPage }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <ValueListItem
      value={catalog}
      isHovered={isHovered}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    />
  );
}
