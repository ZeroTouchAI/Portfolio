import test from "node:test";
import assert from "node:assert/strict";
import { aim, spring } from "./gaze.mjs";

test("looks toward the cursor and never past the limit", () => {
  assert.equal(aim(0), 0);
  assert.equal(aim(5), 1);
  assert.equal(aim(-5), -1);
  assert.ok(aim(0.3) > 0.3 && aim(0.3) < 1);
});

test("spring settles on target without overshooting, even at 20fps", () => {
  for (const dt of [1 / 120, 1 / 60, 1 / 20]) {
    const axis = { pos: 0, vel: 0, target: 1 };
    let max = 0;
    for (let t = 0; t < 2; t += dt) {
      spring(axis, true, dt);
      max = Math.max(max, axis.pos);
    }
    assert.ok(Math.abs(axis.pos - 1) < 0.01, `settles at dt=${dt}`);
    assert.ok(max < 1.05, `no overshoot at dt=${dt}`);
  }
});
