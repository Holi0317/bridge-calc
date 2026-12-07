import * as React from "react";
import List from "@mui/material/List";
import { NameListEntry } from "./name-list-entry";
import { EmptyNamesPlaceholder } from "./empty-names-placeholder";
import { prevNamesSelector } from "../../prev-games/selectors/prev-names";
import { useAppSelector } from "../../hooks";

export function ImportNamesContent() {
  const names = useAppSelector(prevNamesSelector);

  if (names.length === 0) {
    return <EmptyNamesPlaceholder />;
  }
  return (
    <List>
      {names.map((name, i) => (
        <NameListEntry key={`name-list-${i}`} name={name} />
      ))}
    </List>
  );
}
