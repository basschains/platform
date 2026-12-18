import { productImageUrl } from "@/lib/product-image";
import { createFileRoute, Link, notFound, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { fetchProductByHandle, formatPrice } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { CLIP_OPTIONS, clipAttributes, type ClipChoice } from "@/lib/clips";

const productQuery = (handle: string) =>
  queryOptions({
    queryKey: ["product", handle],
    queryFn: async () => {
      const p = await fetchProductByHandle(handle);
      if (!p) throw notFound();
      return p;
    },
  });

export const Route = createFileRoute("/product/$handle")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(productQuery(params.handle)),
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Product — Bass Chains" }, { name: "robots", content: "noindex" }] };
    const p = loaderData.node;
    const img = p.images.edges[0]?.node.url;
    const desc = p.description.slice(0, 155);
    return {
      meta: [
        { title: `${p.title} — Bass Chains` },
        { name: "description", content: desc },
        { property: "og:title", content: p.title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(img ? [{ property: "og:image", content: img }, { name: "twitter:image", content: img }] : []),
      ],
    };
  },
  component: ProductPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-6xl px-6 py-24">
      <h1 className="font-display text-3xl">Product not found</h1>
      <Link to="/shop" className="mt-6 inline-block text-primary underline">Back to shop</Link>
    </div>
  ),
  errorComponent: ({ reset }: ErrorComponentProps) => {
    const router = useRouter();
    return (
      <div className="mx-auto max-w-6xl px-6 py-24">
        <h1 className="font-display text-3xl">This product didn't load</h1>
        <Button className="mt-6" onClick={() => { void router.invalidate(); reset(); }}>Try again</Button>
      </div>
    );
  },
});

function ProductPage() {
  const { handle } = Route.useParams();
  const { data: product } = useSuspenseQuery(productQuery(handle));
  const p = product.node;
  const variants = p.variants.edges.map((e) => e.node);
  const [variantId, setVariantId] = useState(variants[0]?.id ?? "");
  const [imgIdx, setImgIdx] = useState(0);
  const [clip, setClip] = useState<ClipChoice>("standard");
  const variant = variants.find((v) => v.id === variantId) ?? variants[0];
  const addItem = useCartStore((s) => s.addItem);
  const isLoading = useCartStore((s) => s.isLoading);
  const images = p.images.edges.map((e) => e.node);
  const main = images[imgIdx] ?? images[0];

  const handleAdd = async () => {
    if (!variant) return;
    await addItem({ product, variantId: variant.id, variantTitle: variant.title, price: variant.price, quantity: 1, selectedOptions: variant.selectedOptions || [], attributes: clipAttributes(clip) });
    toast.success("Added to bag", { description: p.title, position: "top-center" });
  };

  return (
    <main className="mx-auto grid max-w-6xl gap-12 px-6 py-12 md:grid-cols-2">
      <div>
        <div className="aspect-square overflow-hidden rounded-lg bg-muted">
          {main && <img src={productImageUrl(main.url)} alt={main.altText ?? p.title} className="h-full w-full object-cover" />}
        </div>
        {images.length > 1 && (
          <div className="mt-4 grid grid-cols-5 gap-3">
            {images.map((im, i) => (
              <button key={im.url} onClick={() => setImgIdx(i)} className={`aspect-square overflow-hidden rounded-md border-2 ${i === imgIdx ? "border-primary" : "border-transparent"}`}>
                <img src={productImageUrl(im.url)} alt={im.altText ?? ""} loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
      <div>
        <Link to="/shop" className="text-xs uppercase tracking-widest text-muted-foreground hover:text-primary">← Shop</Link>
        <h1 className="mt-4 font-display text-4xl font-black uppercase tracking-tighter leading-tight">{p.title}</h1>
        {variant && <p className="mt-4 text-2xl">{formatPrice(variant.price.amount, variant.price.currencyCode)}</p>}
        {variants.length > 1 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {variants.map((v) => (
              <Button key={v.id} variant={v.id === variant?.id ? "default" : "outline"} size="sm" onClick={() => setVariantId(v.id)} disabled={!v.availableForSale}>
                {v.title}
              </Button>
            ))}
          </div>
        )}
        <label className="mt-8 block">
          <span className="text-xs font-bold uppercase tracking-[0.25em]">Earplug attachment</span>
          <select value={clip} onChange={(e) => setClip(e.target.value as ClipChoice)} className="mt-2 w-full rounded-md border border-border bg-background px-3 py-3 text-sm">
            {CLIP_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <span className="mt-2 block text-xs text-muted-foreground">Fits Loop, Eargasm, Hears, Unplugs, HearProtek, EarPeace and Ear-Goes as is. For 1of1 Custom Earplugs that have a grip, just pick “Add clip for 1of1 Customs” when you buy any chain and we attach it before shipping. <Link to="/earplugs" className="underline hover:text-signal">See compatible earplugs</Link></span>
        </label>
        <Button size="lg" className="mt-6 w-full" onClick={handleAdd} disabled={isLoading || !variant?.availableForSale}>
          {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : variant?.availableForSale ? "Add to cart" : "Sold out"}
        </Button>
        <p className="mt-10 whitespace-pre-line leading-relaxed text-muted-foreground">{p.description}</p>
      </div>
    </main>
  );
}
