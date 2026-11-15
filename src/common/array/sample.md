---
title: sample
description: Returns a random element, or `undefined` for an empty array.
tags:
  - array
  - random
---

```typescript
sample(["Hi", "Hello", "Hey"]); // "Hey" or another element
sample([]); // undefined
```

Uses `Math.random`: not for security-related purposes.
