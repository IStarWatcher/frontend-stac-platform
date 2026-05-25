import { useState } from "react";
import ValueCard from "./value";
import type { LandingPage } from "@/api/generated/model";

export default function CatalogCard({ catalog }: { catalog: LandingPage }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <ValueCard
      value={catalog}
      isHovered={isHovered}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    />
  );
}
