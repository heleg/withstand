---
title: typedValues
description: "`Object.values` typed as a union of the object's value types."
tags:
  - object
  - types
---

```typescript
typedValues({ cpu: 2, region: "eu" }); // [2, "eu"], type (number | string)[]
```

- The type can lie the same way as in [`typedKeys`](../typedkeys/): values of
  extra runtime keys are returned too, whatever their type.
- Optional properties are typed without `undefined`, but `{ a: undefined }`
  still yields `undefined`.
