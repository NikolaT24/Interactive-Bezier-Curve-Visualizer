import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";

function editor() {
  const html = readFileSync(new URL("./bezier-subdivision.html", import.meta.url), "utf8");
  const controls = {};
  for (const [, id] of html.matchAll(/id="([^"]+)"/g)) {
    controls[id] = { addEventListener(type, handler) { this[type] = handler; } };
  }
  // Display the 800 × 500 canvas at half size to exercise pointer scaling.
  const canvas = controls.bezierCanvas;
  const context = {};
  for (const method of ["clearRect", "beginPath", "moveTo", "lineTo", "stroke", "arc", "fill"]) {
    context[method] = (...args) => assert.ok(args.every(Number.isFinite), method);
  }
  Object.assign(canvas, {
    width: 800, height: 500,
    getContext: () => context,
    getBoundingClientRect: () => ({ left: 10, top: 15, width: 400, height: 250 }),
    setPointerCapture() {},
  });
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const { points, evaluate } = runInNewContext(script + "\n({ points, evaluate })", {
    document: { getElementById: id => controls[id] },
  });
  const pointer = (type, x, y, id = 1) => canvas[type]({
    pointerId: id, isPrimary: true, button: 0, pointerType: "touch",
    clientX: 10 + x / 2, clientY: 15 + y / 2,
  });
  return { points, evaluate, controls, canvas, pointer };
}

test("the cubic reaches both endpoints and the expected midpoint", () => {
  const { evaluate, points } = editor();
  assert.equal(points.length, 4);
  assert.deepEqual(evaluate(points, 0), points[0]);
  assert.deepEqual(evaluate(points, 1), points[3]);
  assert.deepEqual({ ...evaluate(points, 0.5) }, { x: 388.75, y: 140 });
});

test("dragging keeps the last point and ignores unrelated or cancelled pointers", () => {
  const { points, pointer } = editor();
  const last = points.at(-1);
  pointer("pointerdown", 80, 380);
  pointer("pointermove", 300, 210);
  pointer("pointermove", 50, 20, 2);
  pointer("pointercancel", 300, 210);
  pointer("pointermove", 200, 200);
  assert.deepEqual({ ...points[0] }, { x: 300, y: 210 });
  assert.equal(points.length, 4);
  assert.equal(points.at(-1), last);
});

test("clear, add, remove and restore work even with an empty canvas", () => {
  const { controls, canvas, points, pointer } = editor();
  controls.clear.click();
  controls.undo.click();
  controls.slider.value = "0.75";
  controls.slider.input();
  assert.equal(controls.parameter.textContent, "0.75");
  assert.equal(points.length, 0);
  pointer("pointerdown", 400, 250);
  pointer("pointerup", 400, 250);
  assert.equal(points.length, 1);
  canvas.contextmenu({ preventDefault() {} });
  assert.equal(points.length, 0);
  assert.ok(controls.undo.disabled);
  controls.example.click();
  assert.equal(points.length, 4);
});
