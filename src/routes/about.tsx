import { createFileRoute } from "@tanstack/react-router";
import { Founder } from "@/components/Compatibility";
import sam from "@/assets/sam_founder_stool_cropped.jpg.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About us — Bass Chains" },
      { name: "description", content: "Bass Chains is a woman-owned brand from San Diego making handmade necklaces that keep your earplugs safe." },
      { property: "og:title", content: "About us — Bass Chains" },
      { property: "og:description", content: "Meet Samantha Rollins and discover the story behind Bass Chains' handmade earplug necklaces." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const pillars = [
  { title: "Intentional design", body: "Functional yet sexy." },
  { title: "Handmade with love", body: "Each chain is one of a kind. Real people making great products in San Diego, CA." },
  { title: "Women owned business", body: "Led by women. Driven by purpose." },
];

function AboutPage() {
  return (
    <main>
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 md:px-10">
        <div className="aspect-[4/5] overflow-hidden bg-muted">
          <img src={sam.url} alt="Samantha Rollins, founder of Bass Chains, sitting on a stool" fetchPriority="high" className="h-full w-full object-cover" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">About us</p>
          <h1 className="mt-6 font-display text-4xl font-black tracking-[-0.05em] md:text-6xl">HEY, I'M SAM! AND I LOVE LIVE MUSIC.</h1>
          <div className="mt-8 space-y-5 text-muted-foreground">
            <p>Bass Chains started as a fashion-forward solution to a real problem... I kept losing my earplugs on the dance floor. With my engineering background, I'm always thinking about how to design life more efficiently, so I created a stylish, functional way to keep your plugs safe while elevating your look.</p>
            <p>Music has been in my DNA from the start. My dad worked in the industry as the publisher of Vibe &amp; Spin magazine (Quincy Jones is my godfather), and my mom is deaf in her right ear, which made me hyper-aware of sound and obsessed with protecting it. She even gave me my first pair of earplugs.</p>
            <p>Born in San Diego's house, techno, and bass scene, Bass Chains has grown from a local idea to a global accessory for ravers, DJs, and anyone who lives for good sound.</p>
            <p>Bass Chains goes far beyond music. In an overstimulating world, hearing protection is essential for everyone: moms, nurses, construction workers, hypersensitive kids, people with sensory overload, anyone dealing with barking dogs, loud cafés, busy streets, or the chaos of daily life. <strong className="text-foreground">Bass Chains makes earplugs easy to access, impossible to lose, and part of your everyday style.</strong></p>
            <p>Thanks for supporting this tiny, woman-owned brand with a big love for sound and design.</p>
            <p className="text-foreground">💛 Samantha</p>
          </div>
        </div>
      </section>
      <section className="border-t border-border">
        <ul className="mx-auto grid max-w-7xl gap-px bg-border md:grid-cols-3">
          {pillars.map((p) => (
            <li key={p.title} className="bg-background p-8">
              <p className="font-display text-2xl font-black uppercase">{p.title}</p>
              <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
            </li>
          ))}
        </ul>
      </section>
      <div className="border-t border-border"><Founder /></div>
    </main>
  );
}
