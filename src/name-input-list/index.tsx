import * as React from "react";
import {
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { SortableItem } from "./item";
import { INameInputListProps, Setter } from "./types";
import { styled } from "@mui/material/styles";

const Container = styled("div")({
  width: "100%",
});

/**
 * Create a change handler for change in input.
 * This will call change handler provided with new value once the returned function of returned function is called.
 * (Yes, this curries 2 times)
 */
function createChangeHandler<T>(
  items: T[],
  setter: Setter<T>,
  change: (newItems: T[]) => void,
) {
  return (index: number) => (newValue: string) => {
    const newItems = items.slice();
    newItems[index] = setter(newValue, items[index]);
    return change(newItems);
  };
}

/**
 * Create a remove handler function.
 * This will call change handler once the second returned function is called.
 */
function createRemoveHandler<T>(items: T[], change: (newItems: T[]) => void) {
  return (index: number) => () => {
    const newItems = items.slice();
    newItems.splice(index, 1);
    return change(newItems);
  };
}

/**
 * dnd-kit sorts by row identity: a stable id must keep pointing at the same
 * row across reorders, or React swaps row contents in place instead of moving
 * the DOM nodes and the drop animation breaks. Values can be plain strings
 * without identity (entry player names), so ids are minted per slot here and
 * only permuted when this component itself reorders the list.
 */
export function NameInputList<T, V>({
  values,
  onChange,
  error,
  getter,
  setter,
  errorGetter,
}: INameInputListProps<T, V>) {
  const sensors = useSensors(
    // Distance constraint keeps a plain click on the handle from starting a
    // drag. Pointer events cover touch too; the handle's touch-action: none
    // stops the page from scrolling mid-drag.
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const keysRef = React.useRef<string[]>([]);
  const keyCounter = React.useRef(0);

  let keys = keysRef.current;
  if (keys.length !== values.length) {
    // Rows were added or removed. Reorders and edits never change length, so
    // slot keys survive those; removals remount only the trailing rows.
    const previous = keys;
    keys = [];
    for (let i = 0; i < values.length; i++) {
      keys.push(
        i < previous.length ? previous[i] : `item-${keyCounter.current++}`,
      );
    }
    keysRef.current = keys;
  }

  function handleDragEnd({ active, over }: DragEndEvent) {
    if (over == null || active.id === over.id) {
      return;
    }
    // Row ids are always the strings minted below; UniqueIdentifier also
    // admits numbers, which this list never produces.
    const oldIndex = keys.indexOf(active.id as string);
    const newIndex = keys.indexOf(over.id as string);
    // Permute the ids together with the values so each row keeps its id and
    // dnd-kit can settle the drop by moving DOM nodes, not swapping text.
    keysRef.current = arrayMove(keys, oldIndex, newIndex);
    onChange(arrayMove(values, oldIndex, newIndex));
  }

  const changeHandler = createChangeHandler(values, setter, onChange);
  const removeHandler = createRemoveHandler(values, onChange);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      modifiers={[restrictToVerticalAxis]}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={keys} strategy={verticalListSortingStrategy}>
        <Container>
          {values.map((value, index) => (
            <SortableItem
              key={keys[index]}
              id={keys[index]}
              value={getter(value)}
              error={errorGetter(error, value, index)}
              onChange={changeHandler(index)}
              remove={removeHandler(index)}
            />
          ))}
        </Container>
      </SortableContext>
    </DndContext>
  );
}
