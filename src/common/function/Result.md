---
title: Result
description:
  Outcome of an operation that can fail. Returned by `attempt` and `toResult`.
tags:
  - function
  - error
  - types
---

```typescript
type Result<T> = { ok: true; value: T } | { ok: false; error: Error };
```

```typescript
const result = attempt(() => JSON.parse(input));

if (result.ok) {
  result.value;
} else {
  result.error.message;
}
```

`error` is always an `Error`:

- an `Error` or its subclass is kept as is, so `instanceof` checks work;
- any other thrown value (`throw "boom"`) is wrapped: `error.message` is
  `"boom"`, the original value is in `error.cause`.
