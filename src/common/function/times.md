---
title: times
description: Calls a function `n` times with the index from `0` to `n - 1`.
tags:
  - function
  - loop
---

```typescript
times(3, (i) => console.log(`Attempt ${i + 1}`));
```

Returns nothing. To collect results, use [`fromLength`](../../array/fromlength/)
with `map`.
