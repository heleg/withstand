---
title: toResult
description: Awaits a promise and returns a `Result` instead of rejecting.
tags:
  - function
  - error
  - async
---

```typescript
const result = await toResult(fetchUser(id));

if (!result.ok) {
  return null;
}

return result.value;
```

- Promise resolves → `{ ok: true, value }`. Rejects → `{ ok: false, error }`.
  See [`Result`](../result/).
- `toResult` itself never rejects.
- Takes a promise, not a function. If a non-`async` function throws before
  returning its promise, the error is not caught.
- For synchronous code use [`attempt`](../attempt/).
