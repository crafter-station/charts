import assert from "node:assert/strict";
import test from "node:test";
import { sparkColumn } from "@crafter/charts";

// Run with Node after building: Bun resolves this package to src/ instead of dist/.
test("the built package renders a chart through its ESM export", () => {
	assert.equal(sparkColumn([1, 2, 3]), "▃▆█");
});
