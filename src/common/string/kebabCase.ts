type KebabCaseInner<S extends string> = S extends `${infer C}${infer Rest}`
  ? `${C extends Lowercase<C> ? C : `-${Lowercase<C>}`}${KebabCaseInner<Rest>}`
  : S;

export type KebabCase<S extends string> = KebabCaseInner<Uncapitalize<S>>;

export function kebabCase<S extends string>(str: S): KebabCase<S> {
  // Any character that changes when lowercased counts as a capital,
  // exactly like `C extends Lowercase<C>` in the KebabCase type.
  return str.replace(/./gs, (char: string, index: number) => {
    const lower = char.toLowerCase();

    if (char === lower) {
      return char;
    }

    return (index === 0 ? "" : "-") + lower;
  }) as KebabCase<S>;
}
