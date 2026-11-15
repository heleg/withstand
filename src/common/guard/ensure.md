---
title: ensure
description:
  Returns the value typed as `NonNullable<T>`, or throws if it is `null` or
  `undefined`.
tags:
  - guard
  - types
---

```typescript
const root = ensure(document.getElementById("root")); // HTMLElement

const user = ensure(
  users.find((u) => u.id === id),
  `User ${id} not found`,
);
```

- Default message: `"Expected value to be defined"`.
- Falsy values (`0`, `""`, `false`, `NaN`) pass through.
- To filter instead of throwing, use [`isDefined`](../isdefined/).
