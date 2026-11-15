---
title: mapValues
description: Map every value of an object, keeping its keys.
tags:
  - object
---

```typescript
const prices = { apple: 1.5, pear: 2 };

mapValues(prices, (price) => price * 100); // { apple: 150, pear: 200 }
mapValues(prices, (price, key) => `${key}: ${price}`); // key: "apple" | "pear"
```

Returns a new object. The source is not changed.

## Types

- The result keeps the keys of `T`, optional ones stay optional.
- The key in the callback is a string: numeric keys come as `"1"`, not `1`.
- Symbol keys are skipped, and dropped from the result type.

Like [typedKeys](../typedkeys/), the types trust `T`: keys that the object has
at runtime but its type doesn't list are passed to the callback too.
