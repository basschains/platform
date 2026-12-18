import { describe, it, expect } from "vitest";
import { clipAttributes } from "@/lib/clips";

describe("S clip option", () => {
  it("records the S clip on the order line", () => {
    expect(clipAttributes("s-clip")).toEqual([{ key: "Clip", value: "S clip (custom earplugs)" }]);
  });
  it("adds nothing for the standard clip", () => {
    expect(clipAttributes("standard")).toEqual([]);
  });
});
