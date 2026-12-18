import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { fetchProducts } from "@/lib/shopify";
import { giftCardsLast } from "@/lib/product-order";
import { ProductCard } from "@/components/ProductCard";
import silverHang from "@/assets/silver_chain_transparent_draped.webp.asset.json";
import goldHang from "@/assets/gold_chain_transparent_draped.webp.asset.json";
import { HowItWorks, WornStrip } from "@/components/HowItWorks";
import { Compatibility } from "@/components/Compatibility";
import { useEffect, useState } from "react";

const productsQuery = queryOptions({ queryKey: ["products"], queryFn: () => fetchProducts(50) });

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bass Chains — Earplug Jewelry" },
      { name: "description", content: "Earplug necklaces for the sound obsessed. Protect your hearing and never lose your earplugs." },
      { property: "og:title", content: "Bass Chains — Earplug Jewelry" },
      { property: "og:description", content: "Gold and silver chains from Bass Chains." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQuery),
  component: Index,
});

function Index() {
  const { data: products } = useSuspenseQuery(productsQuery);
  const [paused, setPaused] = useState(false);
  const marquee = "SOUND IS SACRED \u00a0 ✳ \u00a0 PROTECT YOUR FREQUENCY \u00a0 ✳ \u00a0 MADE FOR THE DANCE FLOOR \u00a0 ✳ \u00a0 NEVER LOSE YOUR EARPLUGS AGAIN \u00a0 ✳ \u00a0 ";

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);

  return (
    <main className={paused ? "bc-paused" : ""}>
      <section className="relative bg-void isolate flex min-h-[580px] items-center justify-center overflow-hidden md:min-h-[680px]">
        {/* Chains hang from the top corners like a necklace, earplug ends reaching toward the middle */}
        <div aria-hidden="true" className="pointer-events-none absolute -top-[4%] left-[-8%] z-0 h-[40%] origin-top -rotate-[32deg] md:-top-[14%] md:left-[2%] md:h-[52%] md:-rotate-[38deg] lg:-top-[22%] lg:left-[10%] lg:h-[60%] lg:-rotate-[42deg]">
          <img src={silverHang.url} alt="" className="bc-sway h-full w-auto opacity-80" />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute -top-[4%] right-[-8%] z-0 h-[37%] origin-top rotate-[32deg] md:-top-[14%] md:right-[2%] md:h-[49%] md:rotate-[38deg] lg:-top-[22%] lg:right-[10%] lg:h-[57%] lg:rotate-[42deg]">
          <img src={goldHang.url} alt="" className="bc-sway bc-sway-alt h-full w-auto opacity-80" />
        </div>
        <div className="relative z-10 max-w-[1100px] px-5 py-16 text-center">
          <p className="bc-fade mb-8 text-[9px] uppercase tracking-[0.35em] text-muted-foreground md:text-[11px] md:tracking-[0.45em]">
            Jewelry for the sound obsessed
          </p>
          <h1
            className="bc-fade font-display text-[clamp(40px,12.5vw,100px)] font-black leading-[0.85] tracking-[-0.075em] md:text-[clamp(65px,12vw,170px)]"
            style={{ animationDelay: "0.3s" }}
          >
            FOR THE LOVE
            <br />
            OF SOUND.
          </h1>
          <p className="bc-fade mx-auto my-8 max-w-[260px] text-[13px] tracking-wide md:max-w-none md:text-[15px]" style={{ animationDelay: "0.6s" }}>
            Protect your hearing. Never lose your earplugs again.
          </p>
          <Link
            to="/shop"
            className="bc-fade inline-block bg-primary px-8 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-primary-foreground transition hover:scale-105 hover:bg-signal hover:text-signal-foreground"
            style={{ animationDelay: "0.9s" }}
          >
            Explore the chains ↗
          </Link>
        </div>
        <button
          type="button"
          aria-pressed={paused}
          onClick={() => setPaused((v) => !v)}
          className="absolute bottom-3 right-3 z-20 border border-border bg-background px-3 py-2 text-[11px] text-muted-foreground hover:text-foreground"
        >
          {paused ? "Play motion" : "Pause motion"}
        </button>
      </section>

      <div className="flex overflow-hidden bg-signal py-4 text-signal-foreground" aria-hidden="true">
        {[0, 1].map((r) => (
          <div key={r} className="bc-track flex w-max shrink-0">
            {[0, 1, 2].map((i) => (
              <span key={i} className="shrink-0 whitespace-nowrap pr-10 text-xs font-black tracking-[0.25em]">
                {marquee}
              </span>
            ))}
          </div>
        ))}
      </div>

      <HowItWorks />
      <Compatibility />
      <WornStrip />

      <section id="shop" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-20 md:px-10">
        <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">001 / The collection</p>
        <h2 className="mt-6 font-display text-4xl font-black tracking-[-0.05em] md:text-6xl">CHOOSE YOUR CHAIN.</h2>
        {products.length === 0 ? (
          <p className="mt-10 text-muted-foreground">No products found</p>
        ) : (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {giftCardsLast(products).map((p) => (
              <ProductCard key={p.node.id} product={p} />
            ))}
          </div>
        )}
      </section>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-10 text-xs uppercase tracking-[0.3em] text-muted-foreground md:px-10">
          <span>© Bass Chains®</span>
          <a href="https://www.instagram.com/basschains/" target="_blank" rel="noopener noreferrer" className="hover:text-signal">
            Instagram ↗
          </a>
        </div>
      </footer>
    </main>
  );
}
