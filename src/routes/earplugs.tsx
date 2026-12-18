import { createFileRoute, Link } from "@tanstack/react-router";
import { EARPLUG_BRANDS } from "@/lib/earplugs";
import { BrandMark } from "@/components/BrandMark";
import caseShot from "@/assets/eargasm_case_chain_flatlay.jpg.asset.json";

export const Route = createFileRoute("/earplugs")({
  head: () => ({
    meta: [
      { title: "Earplug partners — Bass Chains" },
      { name: "description", content: "Bass Chains work with Loop, Eargasm, Hears, Unplugs, HearProtek, EarPeace, Ear-Goes and custom earplugs." },
      { property: "og:title", content: "Earplug partners — Bass Chains" },
      { property: "og:description", content: "Explore the earplug brands compatible with Bass Chains necklaces and attachment options for custom earplugs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EarplugsPage,
});

function EarplugsPage() {
  return (
    <main>
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 md:px-10">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">Earplug partners</p>
          <h1 className="mt-6 font-display text-5xl font-black tracking-[-0.05em] md:text-7xl">YOUR PLUGS. OUR CHAINS.</h1>
          <p className="mt-6 max-w-md text-muted-foreground">
            Every Bass Chain connects to the earplugs below. Slip the earplug onto the end of the chain and you're set.
          </p>
          <div className="mt-8 border-l-2 border-signal pl-4 text-sm">
            <p className="font-bold uppercase tracking-wide">Custom earplugs (like 1of1)</p>
            <p className="mt-1 text-muted-foreground">For 1of1 Custom Earplugs that have a grip, just pick “Add clip for 1of1 Customs” when you buy any chain and we attach it before shipping.</p>
          </div>
          <Link to="/shop" className="mt-8 inline-block bg-signal px-6 py-3 text-xs font-bold uppercase tracking-[0.25em] text-signal-foreground">Shop chains</Link>
        </div>
        <figure>
          <div className="aspect-[4/5] overflow-hidden bg-muted">
            <img src={caseShot.url} alt="Silver Bass Chain next to the black Eargasm earplug case" className="h-full w-full object-cover" />
          </div>
          <figcaption className="mt-3 text-xs uppercase tracking-widest text-muted-foreground">Eargasm earplugs come in this black case.</figcaption>
        </figure>
      </section>
      <section className="border-t border-border">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-border md:grid-cols-4">
          {EARPLUG_BRANDS.map((b) => (
            <li key={b.name} className="flex min-h-36 flex-col justify-between gap-4 bg-background p-8">
              <div className="flex h-14 items-center"><BrandMark brand={b} large /></div>
              <p className={`mt-2 text-xs uppercase tracking-widest ${b.clip === "s-clip" ? "text-signal" : "text-muted-foreground"}`}>
                {b.clip === "s-clip" ? "Add clip for 1of1 Customs" : "Connects directly"}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
