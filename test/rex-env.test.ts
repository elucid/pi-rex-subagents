import assert from "node:assert/strict";
import { test } from "node:test";
import { insideRex } from "../src/rex.ts";

test("insideRex: REX_BLOCK alone is enough (Rex no longer sets REX_SESSION)", () => {
  assert.equal(insideRex({ REX_BLOCK: "block:01a2607d-907a-7eb0-9a57-60c390c54904" }), true);
});

test("insideRex: still true when an older Rex also sets REX_SESSION", () => {
  assert.equal(insideRex({ REX_SESSION: "session:x", REX_BLOCK: "block:y" } as any), true);
});

test("insideRex: false outside Rex", () => {
  assert.equal(insideRex({}), false);
  assert.equal(insideRex({ REX_SESSION: "session:x" } as any), false);
});
