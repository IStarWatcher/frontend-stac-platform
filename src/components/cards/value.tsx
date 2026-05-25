import { Prose } from "@/components/ui/prose";
import Thumbnail from "@/components/ui/thumbnail";
import { useStore } from "@/store";
import type { StacValue } from "@/types/stac";
import { getStacTitle, getThumbnailAsset } from "@/utils/stac";
import { Card } from "@chakra-ui/react";
import type { ReactNode } from "react";
import { MarkdownHooks } from "react-markdown";

export default function ValueCard({
  value,
  isHovered = false,
  onMouseEnter,
  onMouseLeave,
  footer,
}: {
  value: StacValue;
  isHovered?: boolean;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  footer?: ReactNode;
  }) {
  const setSelectedCollectionId = useStore((s) => s.setSelectedCollectionId);
  
  const thumbnailAsset = getThumbnailAsset(value);
  const description = 'description' in value ? value.description : ''

  return (
    <Card.Root
      size={"sm"}
      variant={"outline"}
      borderWidth={2}
      borderColor={isHovered ? "colorPalette.solid" : "transparent"}
      cursor={"pointer"}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={() => { 
        if (value.type === "Collection") setSelectedCollectionId(value.id);
        if (value.type === "Catalog") setSelectedCollectionId(value.id);
      }}
    >
      <Card.Body gap={2}>
        <Card.Title>{getStacTitle(value)}</Card.Title>
        <Card.Description as="div">
          {thumbnailAsset && <Thumbnail asset={thumbnailAsset} />}
          {description && (
            <Prose lineClamp={3}>
              <MarkdownHooks>{description}</MarkdownHooks>
            </Prose>
          )}
        </Card.Description>
      </Card.Body>
      {footer && <Card.Footer>{footer}</Card.Footer>}
    </Card.Root>
  );
}
