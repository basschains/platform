/** Gift cards aren't chains, so they always sit at the end of the shop grid. */
export function giftCardsLast<T extends { node: { title: string } }>(products: T[]): T[] {
  const isGift = (p: T) => /gift\s*card/i.test(p.node.title);
  return [...products.filter((p) => !isGift(p)), ...products.filter(isGift)];
}
