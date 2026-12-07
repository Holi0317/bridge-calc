import * as React from "react";
import { useTranslation } from "react-i18next";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import Tooltip from "@mui/material/Tooltip";
import ActionDelete from "@mui/icons-material/Delete";
import { DragHandle } from "./drag-handle";
import classes from "./name-input-list.module.css";

interface ISortableItemProps {
  /** Stable row id; dnd-kit sorts by id, not by position. */
  id: string;
  value: string;
  error: string | null;
  onChange: (newValue: string) => void;
  remove(): void;
}

export function SortableItem({
  id,
  value,
  onChange,
  remove,
  error,
}: ISortableItemProps) {
  const { t } = useTranslation();
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={
        isDragging
          ? `${classes.itemContainer} ${classes.dragging}`
          : classes.itemContainer
      }
    >
      <DragHandle
        setActivatorNodeRef={setActivatorNodeRef}
        attributes={attributes}
        listeners={listeners}
      />
      <TextField
        type="text"
        fullWidth
        label={t("Player name")}
        margin="normal"
        value={value}
        error={error != null && error !== ""}
        helperText={error}
        onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
          onChange(event.target.value)
        }
      />
      <Tooltip title={t("Delete name")}>
        <IconButton onClick={remove}>
          <ActionDelete width="24px" height="24px" />
        </IconButton>
      </Tooltip>
    </div>
  );
}
