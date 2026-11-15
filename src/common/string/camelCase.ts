type CamelCase<S extends string> = S extends `${infer A}_${infer B}`
  ? `${A}${Capitalize<CamelCase<B>>}`
  : S;

// Removes every underscore and uppercases the character after each run of
// underscores, exactly like the CamelCase type does.
export function camelCase<S extends string>(str: S): CamelCase<S> {
  return str.replace(/_+(.?)/g, (_, char: string) =>
    char.toUpperCase(),
  ) as CamelCase<S>;
}
