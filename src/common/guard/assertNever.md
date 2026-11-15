---
title: assertNever
description:
  Marks a code path as unreachable. Fails type-checking if a case is not
  handled, and throws at runtime if an unexpected value gets through anyway.
tags:
  - guard
  - types
---

```typescript
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; size: number };

const area = (shape: Shape) => {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.size ** 2;
    default:
      return assertNever(shape);
  }
};
```

## Why

### Compile time: no forgotten cases

In the `default` branch every handled case has already been narrowed away, so
`shape` has type `never`. Now add a new member to the union:

```typescript
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; size: number }
  | { kind: "triangle"; base: number; height: number };
```

`shape` in `default` becomes `{ kind: "triangle", ... }`, which is not
assignable to `never`, and TypeScript reports an error on the `assertNever`
call. Every `switch` over `Shape` that forgot the new case is now a type error,
instead of silently returning `undefined`.

### Runtime: types can lie

Types only describe what the data should be. A value from an API, a database,
`localStorage` or an older client can still be something the union doesn't list.
`assertNever` throws with the actual value
(`Unexpected value: {"kind":"hexagon"}`), so the bug shows up where it happens,
not three functions later.

### Why not just `default: throw`

A plain `throw new Error("Unexpected")` in `default` handles the runtime case
but loses the compile-time check: TypeScript accepts it for any type, so new
union members go unnoticed. `assertNever` requires the argument to be `never`,
which is what makes the check work.

`value satisfies never` gives the same compile-time check inline, but you still
have to write the `throw` and the message yourself every time.
