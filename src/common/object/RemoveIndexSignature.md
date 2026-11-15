---
title: RemoveIndexSignature
description:
  "Removes the `[key: string]` index signature, keeping only explicit keys."
tags:
  - object
  - types
---

```typescript
type Env = {
  NODE_ENV: string;
  PORT: string;
  [key: string]: string | undefined;
};

type KnownEnv = RemoveIndexSignature<Env>;
// { NODE_ENV: string; PORT: string }
// keyof KnownEnv: "NODE_ENV" | "PORT"
```

Also drops numeric and symbol keys. Template literal signatures
(``[key: `data-${string}`]``) are kept.
