import * as React from "react";
import { SortableHandle } from "react-sortable-hoc";
import EditorDragHandle from "@mui/icons-material/DragHandle";
import classes from "./name-input-list.module.css";

export const DragHandle = SortableHandle(() => (
  <EditorDragHandle color="action" className={classes.handle} />
));
