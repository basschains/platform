import loop from "@/assets/earplug-logos/loop_logo.png.asset.json";
import eargasm from "@/assets/earplug-logos/eargasm_logo.png.asset.json";
import hears from "@/assets/earplug-logos/hears_logo.png.asset.json";
import unplugs from "@/assets/earplug-logos/unplugs_logo.png.asset.json";
import hearprotek from "@/assets/earplug-logos/hearprotek_logo.png.asset.json";
import earpeace from "@/assets/earplug-logos/earpeace_logo.png.asset.json";
import eargoes from "@/assets/earplug-logos/eargoes_logo.png.asset.json";

export type EarplugBrand = { name: string; clip: "standard" | "s-clip"; logo?: string; url?: string };

export const EARPLUG_BRANDS: EarplugBrand[] = [
  { name: "Loop", clip: "standard", url: "https://us.loopearplugs.com/", logo: loop.url },
  { name: "Eargasm", clip: "standard", url: "https://www.eargasm.com/", logo: eargasm.url },
  { name: "Hears", clip: "standard", url: "https://hears.com/", logo: hears.url },
  { name: "Unplugs", clip: "standard", url: "https://unplugshearing.com/", logo: unplugs.url },
  { name: "HearProtek", clip: "standard", url: "https://hearprotek.com/", logo: hearprotek.url },
  { name: "EarPeace", clip: "standard", url: "https://www.earpeace.com/", logo: earpeace.url },
  { name: "Ear-Goes", clip: "standard", url: "https://eargoes.com/", logo: eargoes.url },
  { name: "1of1 Custom", clip: "s-clip", url: "https://1of1custom.com/" },
];
