import { Link } from "@tanstack/react-router";
import { CartDrawer } from "./CartDrawer";
import logo from "@/assets/bass-chains-logo.png.asset.json";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 md:px-10">
        <Link
          to="/"
          className="shrink-0"
          aria-label="Bass Chains home"
          onClick={(event) => {
            if (
              window.location.pathname !== "/" ||
              event.button !== 0 ||
              event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
            ) return;

            event.preventDefault();
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
            });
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
