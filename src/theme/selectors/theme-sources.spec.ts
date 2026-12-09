import { expect, test } from "vitest";
import { trans as t } from "../../utils/translate";
import { themeSourcesSelector } from "./theme-sources";
import type { TFunction } from "i18next";

test("it should select translated drop down source", () => {
  const actual = themeSourcesSelector(
    t as unknown as TFunction<"translation", undefined>,
  );
  expect(actual).toMatchSnapshot();
});
