import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { fetchProducts } from "@/lib/shopify";
import { giftCardsLast } from "@/lib/product-order";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";

const productsQuery = queryOptions({ queryKey: ["products"], queryFn: () => fetchProducts(50) });

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop earplug necklaces — Bass Chains" },
      { name: "description", content: "Choose your Bass Chain. Shop earplug necklaces and gift cards from Bass Chains." },
      { property: "og:title", content: "Shop earplug necklaces — Bass Chains" },
      { property: "og:description", content: "Explore the Bass Chains collection and choose your earplug necklace." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQuery),
  component: ShopPage,
  pendingComponent: () => <main className="mx-auto max-w-7xl px-6 py-20 md:px-10"><p role="status" className="text-muted-foreground">Loading chains…</p></main>,
  errorComponent: ({ reset }) => {
    const router = useRouter();
    return (
      <main className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <h1 className="font-display text-3xl font-black uppercase">The collection couldn't load</h1>
        <Button className="mt-6" onClick={() => { void router.invalidate(); reset(); }}>Try again</Button>
      </main>
    );
  },
  notFoundComponent: () => <main className="mx-auto max-w-7xl px-6 py-20 md:px-10"><h1 className="font-display text-3xl">Collection not found</h1><Link to="/" className="mt-6 inline-block underline">Back to home</Link></main>,
});

function ShopPage() {
  const { data: products } = useSuspenseQuery(productsQuery);
  return (
    <main className="mx-auto max-w-7xl px-6 py-16 md:px-10">
      <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">001 / The collection</p>
      <h1 className="mt-6 font-display text-4xl font-black md:text-6xl">CHOOSE YOUR CHAIN.</h1>
      {products.length === 0 ? (
        <p className="mt-10 text-muted-foreground">No products found</p>
      ) : (
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {giftCardsLast(products).map((product, index) => <ProductCard key={product.node.id} product={product} priority={index < 3} />)}
        </div>
      )}
    </main>
  );
}