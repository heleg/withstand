export type Entries<T extends object> = {
  [K in keyof T]-?: [K, Required<T>[K]];
}[keyof T][];

export const typedEntries = <T extends object>(obj: T) =>
  Object.entries(obj) as Entries<T>;
