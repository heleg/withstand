---
title: typedEntries
description: "`Object.entries` typed as `[key, value]` pairs of the object."
tags:
  - object
  - types
---

```typescript
const limits = { cpu: 2, region: "eu" };

for (const [key, value] of typedEntries(limits)) {
  if (key === "cpu") {
    value; // number
  }
}
```

- The type can lie the same way as in [`typedKeys`](../typedkeys/): extra
  runtime keys come with values of any type, not listed in the type.
- Optional properties are typed without `undefined`, but `{ a: undefined }`
  still yields `["a", undefined]`.
