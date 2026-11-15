const describe = (value: unknown) => {
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
};

export const assertNever = (value: never, message?: string): never => {
  throw new Error(message ?? `Unexpected value: ${describe(value)}`);
};
