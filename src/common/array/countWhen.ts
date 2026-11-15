export const countWhen = <T>(
  array: readonly T[],
  condition: (item: T) => boolean,
) => array.reduce((acc, curr) => (condition(curr) ? acc + 1 : acc), 0);
