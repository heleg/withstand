import type { CSSProperties } from "react";

import { type KebabCase, kebabCase } from "../common/string/kebabCase";

type Vars = Record<string, string | number>;

export type CSSVars<T extends Vars> = {
  [K in keyof T as `--${KebabCase<K & string>}`]: T[K];
};

export type StyleWithVars<T extends Vars> = CSSProperties & CSSVars<T>;

export const cssVars = <T extends Vars>(
  vars: T,
  style?: CSSProperties,
): StyleWithVars<T> => {
  const varsObject = Object.fromEntries(
    Object.entries(vars).map(([key, value]) => [`--${kebabCase(key)}`, value]),
  ) as CSSVars<T>;

  return { ...varsObject, ...style };
};
