import * as React from "react";
import { useTranslation } from "react-i18next";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import Tooltip from "@mui/material/Tooltip";
import ActionDelete from "@mui/icons-material/Delete";
import { DragHandle, Handle } from "./drag-handle";
import { styled } from "@mui/material/styles";

const ItemContainer = styled("div", {
  shouldForwardProp: (prop) => prop !== "dragging",
})<{ dragging: boolean }>(({ dragging }) => ({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  ...(dragging && {
    position: "relative",
    zIndex: 1,
    [`& ${Handle}`]: {
      cursor: ["move", "grabbing"],
    },
  }),
}));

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
    <ItemContainer
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      dragging={isDragging}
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
    </ItemContainer>
  );
}
