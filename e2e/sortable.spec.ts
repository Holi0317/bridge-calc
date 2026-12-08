import { expect, test, type Locator, type Page } from "@playwright/test";
import { openVisualPage } from "./fixtures";

function inputs(page: Page) {
  return page.locator("main").getByRole("textbox");
}

function handles(page: Page) {
  // dnd-kit marks every row activator with aria-roledescription="sortable".
  return page.locator('main button[aria-roledescription="sortable"]');
}

// boundingBox() is nullable when the element is not rendered.
async function rowCenter(handle: Locator) {
  const box = await handle.boundingBox();
  if (box == null) {
    throw new Error("Drag handle is not visible");
  }
  return { cx: box.x + box.width / 2, cy: box.y + box.height / 2 };
}

// The entry page seeds four random names on mount, so the expected order is
// derived from the initial values: the first two rows swap.
async function readNames(page: Page) {
  return inputs(page).evaluateAll((els) =>
    els.map((el) => (el instanceof HTMLInputElement ? el.value : "")),
  );
}

async function expectSwap(page: Page, names: string[]) {
  await expect(inputs(page).nth(0)).toHaveValue(names[1]);
  await expect(inputs(page).nth(1)).toHaveValue(names[0]);
  await expect(inputs(page).nth(2)).toHaveValue(names[2]);
  await expect(inputs(page).nth(3)).toHaveValue(names[3]);
}

test("keyboard reorder", async ({ page }) => {
  await openVisualPage(page, "/entry");
  await expect(inputs(page)).toHaveCount(4);
  const names = await readNames(page);

  const handle = handles(page).first();
  await handle.focus();

  // dnd-kit's keyboard sensor attaches its move/end keydown listener in a
  // setTimeout after pickup; back-to-back keypresses can starve it, so give
  // each press a beat.
  await page.keyboard.press("Space");
  await expect(handle).toHaveAttribute("aria-pressed", "true");
  await page.waitForTimeout(50);
  await page.keyboard.press("ArrowDown");
  await page.waitForTimeout(50);
  await page.keyboard.press("Space");
  // dnd-kit removes aria-pressed once the drag ends.
  await expect(handle).not.toHaveAttribute("aria-pressed", "true");

  await expectSwap(page, names);
});

test("pointer reorder", async ({ page }) => {
  await openVisualPage(page, "/entry");
  await expect(inputs(page)).toHaveCount(4);
  const names = await readNames(page);

  const first = await rowCenter(handles(page).first());
  const second = await rowCenter(handles(page).nth(1));
  // Drag a bit past the halfway point between the two rows: collision
  // detection picks the droppable whose (original) rect is closest to the
  // dragged item's center, so short of the midpoint it stays over itself.
  const fromY = first.cy;
  const targetY = (first.cy + second.cy) / 2 + 5;
  const cx = first.cx;

  await page.mouse.move(cx, fromY);
  await page.mouse.down();
  await page.mouse.move(cx, targetY, { steps: 12 });
  await page.mouse.up();

  await expectSwap(page, names);
});

test.use({ hasTouch: true });
test("touch reorder", async ({ page }) => {
  await openVisualPage(page, "/entry");
  await expect(inputs(page)).toHaveCount(4);
  const names = await readNames(page);

  const first = await rowCenter(handles(page).first());
  const second = await rowCenter(handles(page).nth(1));
  const fromY = first.cy;
  // Same reasoning as the pointer test: go past the halfway point.
  const targetY = (first.cy + second.cy) / 2 + 5;
  const cx = first.cx;

  // Chromium synthesizes pointer events from touch input, which is what the
  // PointerSensor consumes; the handle's touch-action: none suppresses scroll.
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [{ x: cx, y: fromY }],
  });
  for (let i = 1; i <= 12; i++) {
    // Touch moves must be sent in order to simulate a drag gesture.
    // eslint-disable-next-line no-await-in-loop
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [{ x: cx, y: fromY + ((targetY - fromY) * i) / 12 }],
    });
  }
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });

  await expectSwap(page, names);
});
