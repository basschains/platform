import images from "./product-images.json";

const localImages = new Map<string, string>(Object.entries(images));

// Match the full versioned URL so updated photos load directly from Shopify.
export function productImageUrl(url: string) {
  return localImages.get(url) ?? url;
}
