---
title: attempt
description:
  Runs a synchronous function and returns a `Result` instead of throwing.
tags:
  - function
  - error
---

```typescript
const result = attempt(() => JSON.parse(input));
const config = result.ok ? result.value : defaultConfig;
```

- `fn` returns → `{ ok: true, value }`. `fn` throws → `{ ok: false, error }`.
  See [`Result`](../result/).
- `attempt` itself never throws.
- A function that returns a promise is a type error: a rejection happens after
  `attempt` has returned, so it can't be caught. Use [`toResult`](../toresult/)
  for promises.
