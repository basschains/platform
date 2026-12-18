import { productImageUrl } from "@/lib/product-image";
import { Link } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useCartStore } from "@/stores/cartStore";
import { formatPrice, type ShopifyProduct } from "@/lib/shopify";

export function ProductCard({ product, priority = false }: { product: ShopifyProduct; priority?: boolean }) {
  const addItem = useCartStore((s) => s.addItem);
  const isLoading = useCartStore((s) => s.isLoading);
  const p = product.node;
  const variant = p.variants.edges[0]?.node;
  const img = p.images.edges[0]?.node;
  const available = !!variant?.availableForSale;

  const handleAdd = async () => {
    if (!variant) return;
    await addItem({
      product,
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity: 1,
      selectedOptions: variant.selectedOptions || [],
    });
    toast.success("Added to bag", { description: p.title, position: "top-center" });
  };

  return (
    <article className="group flex flex-col bg-card">
      <Link to="/product/$handle" params={{ handle: p.handle }} className="block overflow-hidden">
        <div className="aspect-square bg-muted">
          {img && (
            <img
              src={productImageUrl(img.url)}
              alt={img.altText ?? p.title}
              loading={priority ? "eager" : "lazy"}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )}
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <Link to="/product/$handle" params={{ handle: p.handle }}>
          <h3 className="text-sm uppercase tracking-[0.12em]">{p.title}</h3>
        </Link>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <span className="text-lg">
            {formatPrice(p.priceRange.minVariantPrice.amount, p.priceRange.minVariantPrice.currencyCode)}
          </span>
          <button
            type="button"
            onClick={handleAdd}
            disabled={isLoading || !available}
            className="bg-primary px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-primary-foreground transition hover:bg-signal disabled:opacity-50"
          >
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : available ? "Add to cart" : "Sold out"}
          </button>
        </div>
      </div>
    </article>
  );
}
