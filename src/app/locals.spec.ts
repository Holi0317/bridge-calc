/// <reference types="node" />
import { expect, test } from "vitest";
import * as path from "path";
import { promises as fs } from "fs";
import { languages } from "./languages";
import en from "./locals/en";
import zh from "./locals/zh";
import zhTw from "./locals/zh-tw";

const locals: Record<string, typeof en> = { en, zh, "zh-tw": zhTw };
const localeDirectory = path.join(process.cwd(), "src", "app", "locals");

test("All languages should have their local file", async () => {
  const expected = languages.map((lang) => `${lang}.ts`).sort();
  const actual = (await fs.readdir(localeDirectory)).sort();

  expect(actual).toEqual(expected);
});

test("All locals should export a default object", () => {
  Object.values(locals).forEach((local) => {
    expect(typeof local).toBe("object");
  });
});

test("All locals should have same entries", () => {
  const defaultKeys = Object.keys(en);

  languages
    .filter((lang) => lang !== "en")
    .map((lang) => locals[lang])
    .map((local) => Object.keys(local))
    .forEach((keys) => {
      // We are not sorting here because key order should be preserved
      expect(keys).toEqual(defaultKeys);
    });
});

test("Number of line should be same among all locals", async () => {
  const defaultData = await fs.readFile(
    path.join(localeDirectory, "en.ts"),
    "utf8",
  );
  const defaultLoc = defaultData.split("\n").length;

  const promises = languages
    .filter((lang) => lang !== "en")
    .map((lang) => path.join(localeDirectory, `${lang}.ts`))
    .map((file) => fs.readFile(file, "utf8"));

  const results = await Promise.all(promises);

  results
    .map((res) => res.split("\n").length)
    .forEach((loc) => {
      expect(loc).toEqual(defaultLoc);
    });
});
