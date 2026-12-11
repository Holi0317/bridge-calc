import { expect, test } from "vitest";

import { addNameAction, addRandomNameAction } from "./add-name";

test("it should return add name action", () => {
  const expected = {
    type: "GAME_SETTINGS/ADD_NAME",
    payload: { name: "John", ID: "0" },
  };
  const actual = addNameAction("John");
  expect(actual).toEqual(expected);
});

test("add random name should return add name action", () => {
  const actual = addRandomNameAction();
  expect(actual.type).toEqual("GAME_SETTINGS/ADD_NAME");
  expect(actual.payload.ID).toEqual("1");
  expect(typeof actual.payload.name).toEqual("string");
});
