---
title: camelCaseKeys
description:
  Returns a new object with top-level keys converted from snake_case to
  camelCase.
tags:
  - object
  - case
---

```typescript
camelCaseKeys({ user_id: 1, first_name: "Ada" });
// { userId: 1, firstName: "Ada" }
```

- Shallow: nested objects keep their keys.
- Keys follow [`camelCase`](../../string/camelcase/) rules.
- Result is a plain object: symbol keys and the prototype are dropped.
- If two keys collide (`user_id` and `userId`), the later one wins.
