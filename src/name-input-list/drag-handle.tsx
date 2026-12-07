import * as React from "react";
import { DraggableAttributes } from "@dnd-kit/core";
import type { SyntheticListenerMap } from "@dnd-kit/core/dist/hooks/utilities";
import EditorDragHandle from "@mui/icons-material/DragHandle";
import classes from "./name-input-list.module.css";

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
    <button
      type="button"
      ref={setActivatorNodeRef}
      className={classes.handle}
      {...attributes}
      {...listeners}
    >
      <EditorDragHandle color="action" />
    </button>
  );
}
