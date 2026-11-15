import { isDefined } from "./isDefined";

export const ensure = <T>(
  value: T,
  message = "Expected value to be defined",
): NonNullable<T> => {
  if (!isDefined(value)) {
    throw new Error(message);
  }

  return value;
};
