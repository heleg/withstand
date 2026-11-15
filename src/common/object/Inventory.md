---
title: Inventory
description:
  "`Partial<Record<K, V>>`: a lookup table where any key may be missing."
tags:
  - object
  - types
---

```typescript
const stock: Inventory<string, number> = { apple: 3 };

stock.cherry; // number | undefined
```

With `Record<string, number>`, `stock.cherry` is typed as `number` (unless
`noUncheckedIndexedAccess` is on).

With literal keys, only some of them can be set:

```typescript
const prices: Inventory<"s" | "m" | "l", number> = { s: 10 };
```
