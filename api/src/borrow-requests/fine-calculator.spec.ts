import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { calculateFine } from "./fine-calculator";
describe("calculateFine", () => {
 it("returns 0 when returned on time", () => assert.equal(calculateFine(new Date("2026-01-10"),new Date("2026-01-10")),0));
 it("charges for each day late", () => assert.equal(calculateFine(new Date("2026-01-10"),new Date("2026-01-13")),30));
 it("does not charge when returned early", () => assert.equal(calculateFine(new Date("2026-01-10"),new Date("2026-01-08")),0));
});
