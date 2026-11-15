---
title: isDefined
description: Type guard that checks a value is neither `null` nor `undefined`.
tags:
  - guard
  - types
  - predicate
---

```typescript
[1, null, 2, undefined, 0].filter(isDefined);
// [1, 2, 0], typed as number[]
```

Falsy values (`0`, `""`, `false`) are kept, unlike `.filter(Boolean)`.
