export const typedValues = <T extends object>(obj: T) =>
  Object.values(obj) as Required<T>[keyof T][];
