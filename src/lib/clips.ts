import type { LineAttribute } from "./shopify";

export type ClipChoice = "standard" | "s-clip";

export const CLIP_OPTIONS: { value: ClipChoice; label: string }[] = [
  { value: "standard", label: "Standard (Loop, Eargasm, Hears, Unplugs, HearProtek, EarPeace, Ear-Goes)" },
  { value: "s-clip", label: "Add clip for 1of1 Customs" },
];

/** Only the S clip is recorded on the order, so fulfillment knows to attach it. */
export function clipAttributes(choice: ClipChoice): LineAttribute[] {
  return choice === "s-clip" ? [{ key: "Clip", value: "S clip (custom earplugs)" }] : [];
}
