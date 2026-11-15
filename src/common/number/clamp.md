---
title: clamp
description:
  Restricts a number to the [min, max] range. Values below min become min,
  values above max become max, values in range are returned unchanged.
tags:
  - number
  - math
---

```typescript
const setVolume = (volume: number) => clamp(volume, 0, 100);

setVolume(150); // 100
setVolume(-20); // 0
setVolume(42); // 42
```
