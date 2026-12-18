import type { EarplugBrand } from "@/lib/earplugs";

export function BrandMark({ brand, large = false }: { brand: EarplugBrand; large?: boolean }) {
  const h = large ? "h-12 max-w-[180px]" : "h-10 max-w-[140px]";
  const mark = brand.logo ? (
    <img src={brand.logo} alt={brand.name} loading="lazy" className={`${h} w-auto object-contain object-left`} />
  ) : (
    <p className={`font-display font-black uppercase ${large ? "text-2xl" : "text-xl"}`}>{brand.name}</p>
  );
  if (!brand.url) return mark;
  return (
    <a href={brand.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${brand.name} (opens in a new tab)`} title={`Visit ${brand.name}`} className="inline-flex opacity-80 transition hover:scale-105 hover:opacity-100 focus-visible:opacity-100">
      {mark}
    </a>
  );
}
