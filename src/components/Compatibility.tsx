import { Link } from "@tanstack/react-router";
import { EARPLUG_BRANDS } from "@/lib/earplugs";
import { BrandMark } from "@/components/BrandMark";
import founderProfile from "@/assets/founder_earplug_profile.jpg.asset.json";
import founderSeated from "@/assets/founder_seated_portrait.jpg.asset.json";
import founderClose from "@/assets/founder_chain_closeup.jpg.asset.json";

export function Compatibility() {
  return (
    <section className="border-b border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:px-10">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">Works with your earplugs</p>
          <h2 className="mt-6 font-display text-4xl font-black tracking-[-0.05em] md:text-6xl">ONE CHAIN. EVERY EARPLUG.</h2>
          <p className="mt-6 max-w-md text-muted-foreground">
            Our necklaces attach to most earplugs shown below! For 1of1 Custom Earplugs that have a grip, just pick “Add clip for 1of1 Customs” when you buy any chain and we attach it before shipping.
          </p>
          <Link to="/earplugs" className="mt-8 inline-block border border-foreground px-6 py-3 text-xs font-bold uppercase tracking-[0.25em] hover:bg-signal hover:text-black">
            See our earplug partners
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-px self-start bg-border">
          {EARPLUG_BRANDS.map((b) => (
            <li key={b.name} className="flex min-h-28 flex-col justify-between gap-3 bg-background p-5">
              <div className="flex h-12 items-center"><BrandMark brand={b} /></div>
              <p className={`mt-1 text-xs uppercase tracking-widest ${b.clip === "s-clip" ? "text-signal" : "text-muted-foreground"}`}>
                {b.clip === "s-clip" ? "Add clip for 1of1 Customs" : "Fits as is"}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Founder() {
  const shots = [
    { src: founderProfile.url, alt: "Bass Chains founder wearing an earplug connected to her chain" },
    { src: founderClose.url, alt: "Close-up of the founder holding a silver chain with earplugs" },
    { src: founderSeated.url, alt: "Portrait of the Bass Chains founder wearing layered chains" },
  ];
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-10 md:px-10">
        <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">Behind the chains</p>
        <h2 className="mt-6 font-display text-4xl font-black tracking-[-0.05em] md:text-6xl">MADE BY SOMEONE WHO LIVES FOR SOUND.</h2>
      </div>
      <div className="grid grid-cols-1 gap-px bg-border sm:grid-cols-3">
        {shots.map((s) => (
          <div key={s.src} className="aspect-[3/4] overflow-hidden bg-muted">
            <img src={s.src} alt={s.alt} loading="lazy" className="h-full w-full object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
