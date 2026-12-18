import earClose from "@/assets/gold_earplug_ear_profile.jpg.asset.json";
import cpVest from "@/assets/cp_green_vest_color_earplugs.jpg.asset.json";
import man from "@/assets/earplug_chain_portrait_man.jpg.asset.json";
import sunset from "@/assets/earplug_chain_profile_sunset.jpg.asset.json";
import kitchen from "@/assets/earplug_chain_lifestyle_kitchen.jpg.asset.json";
import attached from "@/assets/chain_attached_earplug_hand.jpg.asset.json";

const steps: { n: string; title: string; body: string; img: string; alt: string }[] = [
  { n: "01", title: "Attach your earplugs.", body: "Each end of the chain holds an earplug, so your protection is always attached.", img: attached.url, alt: "Hand holding a silver chain with an earplug attached to the end" },
  { n: "02", title: "Wear it like jewelry.", body: "Between sets, your earplugs hang from your neck. No pockets, no lost plugs.", img: cpVest.url, alt: "Woman in a green vest wearing a chain with pink and green earplugs" },
  { n: "03", title: "Plug in when it gets loud.", body: "Pop them in when the bass drops. The chain stays connected the whole night.", img: earClose.url, alt: "Person in warm golden light with a gold earplug in their ear, attached to a gold chain" },
];

export function HowItWorks() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">How it works</p>
        <h2 className="mt-6 max-w-3xl font-display text-4xl font-black tracking-[-0.05em] md:text-6xl">
          A NECKLACE THAT HOLDS YOUR EARPLUGS.
        </h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <figure key={s.n} className="flex flex-col bg-card">
              <div className="flex aspect-[4/5] gap-px overflow-hidden bg-muted">
                <img src={s.img} alt={s.alt} loading="lazy" className="h-full min-w-0 flex-1 object-cover" />
              </div>
              <figcaption className="p-6">
                <span className="text-xs font-bold tracking-[0.3em] text-signal">{s.n}</span>
                <h3 className="mt-3 text-lg font-bold uppercase tracking-wide">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WornStrip() {
  const shots = [
    { src: man.url, alt: "Man wearing a silver chain with an earplug in his ear" },
    { src: sunset.url, alt: "Woman at sunset with a chain-connected earplug in her ear" },
    { src: kitchen.url, alt: "Woman wearing layered chains with an earplug in" },
  ];
  return (
    <section className="border-b border-border">
      <div className="grid grid-cols-1 sm:grid-cols-3">
        {shots.map((s) => (
          <div key={s.src} className="aspect-[3/4] overflow-hidden bg-muted">
            <img src={s.src} alt={s.alt} loading="lazy" className="h-full w-full object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
