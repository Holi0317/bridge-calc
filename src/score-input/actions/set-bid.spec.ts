import { expect, test } from "vitest";
import { setBidAction } from "./set-bid";

import { genMap } from "../../../test-fixtures/current-game-states";

test("it should return set bid action", () => {
  const bidMap = genMap(0, 0, 0, 0);
  const expected = {
    type: "CURRENT_GAME/SET_BID",
    payload: bidMap,
  };
  const actual = setBidAction(bidMap);
  expect(actual).toEqual(expected);
});
