import * as React from "react";
import { DraggableAttributes } from "@dnd-kit/core";
import type { SyntheticListenerMap } from "@dnd-kit/core/dist/hooks/utilities";
import EditorDragHandle from "@mui/icons-material/DragHandle";
import { styled } from "@mui/material/styles";

export const Handle = styled("button")({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  border: "none",
  background: "none",
  padding: 0,
  width: "24px",
  height: "24px",
  cursor: ["move", "grab"],
  // Prevent the page from scrolling while dragging with touch.
  touchAction: "none",
});

interface IDragHandleProps {
  setActivatorNodeRef: (node: HTMLElement | null) => void;
  attributes: DraggableAttributes;
  listeners: SyntheticListenerMap | undefined;
}

/**
 * Activator node of one sortable row: keyboard focus, aria attributes and
 * pointer listeners come from dnd-kit's useSortable.
 */
export function DragHandle({
  setActivatorNodeRef,
  attributes,
  listeners,
}: IDragHandleProps) {
  return (
    <Handle
      type="button"
      ref={setActivatorNodeRef}
      {...attributes}
      {...listeners}
    >
      <EditorDragHandle color="action" />
    </Handle>
  );
}
