---
title: fromLength
description: Creates an array of indexes `[0, 1, …, length - 1]`.
tags:
  - array
---

```typescript
fromLength(4); // [0, 1, 2, 3]
fromLength(3).map((i) => `Item ${i + 1}`); // ["Item 1", "Item 2", "Item 3"]
```
