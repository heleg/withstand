---
title: typedKeys
description: "`Object.keys` typed as `(keyof T)[]` instead of `string[]`."
tags:
  - object
  - types
---

```typescript
const limits = { cpu: 2, memory: 512 };

for (const key of typedKeys(limits)) {
  limits[key]; // key: "cpu" | "memory"
}
```

## The type can lie

`Object.keys` returns `string[]` on purpose: an object may have more keys at
runtime than its type lists, and TypeScript allows that.

```typescript
const server = { cpu: 2, memory: 512, name: "db-1" };
const limits: { cpu: number; memory: number } = server; // no error

typedKeys(limits); // ["cpu", "memory", "name"]
// type: ("cpu" | "memory")[]
```

`"name"` is not in the type, but you get it anyway. A `switch` over the keys
won't handle it, and `limits[key]` is `"db-1"`, not a `number`.

Also:

- numeric keys come back as strings;
- symbol keys are not returned.

Safe for objects you create and type yourself. Not for API responses or values
typed as a narrower interface.
