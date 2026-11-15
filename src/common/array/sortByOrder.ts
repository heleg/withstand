export const sortByOrder = <T, K>(
  items: T[],
  order: readonly K[],
  selector: (item: T) => K,
): T[] => {
  const ranks = new Map(order.map((key, i) => [key, i]));

  return items.toSorted(
    (a, b) =>
      (ranks.get(selector(a)) ?? Infinity) -
      (ranks.get(selector(b)) ?? Infinity),
  );
};
