import { describe, it, expect } from "vitest";
import { giftCardsLast } from "@/lib/product-order";

const p = (title: string) => ({ node: { title } });

describe("shop order", () => {
  it("moves the gift card to the bottom and keeps chain order", () => {
    const out = giftCardsLast([p("Collab Necklace"), p("Bass Chains Gift Card"), p("Figaro 4mm Gold")]);
    expect(out.map((x) => x.node.title)).toEqual(["Collab Necklace", "Figaro 4mm Gold", "Bass Chains Gift Card"]);
  });
});
