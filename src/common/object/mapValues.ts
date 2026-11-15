type StringKey<T> = Exclude<keyof T, symbol>;

export type MappedValues<T extends object, U> = {
  [K in keyof T as K extends symbol ? never : K]: U;
};

export const mapValues = <T extends object, U>(
  obj: T,
  cb: (value: Required<T>[StringKey<T>], key: `${StringKey<T>}`) => U,
) =>
  Object.fromEntries(
    Object.entries(obj).map(([key, value]) => [
      key,
      cb(value, key as `${StringKey<T>}`),
    ]),
  ) as MappedValues<T, U>;
