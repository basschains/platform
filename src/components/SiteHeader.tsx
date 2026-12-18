import { Link } from "@tanstack/react-router";
import { CartDrawer } from "./CartDrawer";
import logo from "@/assets/bass-chains-logo.png.asset.json";

function scrollHome() {
  const distance = window.scrollY;
  if (!distance || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo({ top: 0, behavior: "instant" });
    return;
  }

  const duration = Math.min(900, 450 + distance * 0.2);
  const start = performance.now();
  let lastPosition = distance;

  function step(now: number) {
    // Yield if the visitor scrolls or navigates away mid-animation.
    if (window.scrollY !== lastPosition || window.location.pathname !== "/") return;
    const progress = Math.min(1, Math.max(0, (now - start) / duration));
    const remaining = (1 + Math.cos(Math.PI * progress)) / 2;
    window.scrollTo({ top: distance * remaining, behavior: "instant" });
    lastPosition = window.scrollY;
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 md:px-10">
        <Link
          to="/"
          className="shrink-0 cursor-pointer rounded-sm transition-[scale,translate,opacity] duration-300 ease-out hover:opacity-80 focus-visible:ring-2 focus-visible:ring-signal motion-safe:hover:-translate-y-0.5 motion-safe:hover:scale-[1.035] motion-safe:active:scale-[0.98] motion-reduce:transition-none"
          aria-label="Bass Chains home"
          onClick={(event) => {
            if (
              window.location.pathname !== "/" ||
              event.button !== 0 ||
              event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
            ) return;

            event.preventDefault();
            scrollHome();
          }}
        >
          <img src={logo.url} alt="Bass Chains" className="h-5 w-auto sm:h-7 md:h-10" fetchPriority="high" />
        </Link>
        <nav className="flex items-center gap-3 sm:gap-4 md:gap-6">
          <Link to="/about" className="whitespace-nowrap text-xs uppercase tracking-[0.15em] sm:tracking-[0.3em] transition-colors hover:text-signal">About us</Link>
          <Link to="/shop" activeProps={{ className: "text-signal" }} className="text-xs uppercase tracking-[0.15em] sm:tracking-[0.3em] transition-colors hover:text-signal">
            Shop
          </Link>
          <span className="hidden text-xs text-muted-foreground sm:inline">/</span>
          <CartDrawer />
        </nav>
      </div>
    </header>
  );
}
