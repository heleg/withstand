---
title: camelCase
description: Converts snake_case to camelCase, both the value and the type.
tags:
  - string
  - case
---

```typescript
camelCase("created_at_utc"); // "createdAtUtc", type "createdAtUtc"
```

Every `_` is removed, the character after it is uppercased:

```typescript
camelCase("USER_ID"); // "USERID"
camelCase("item_2"); // "item2"
camelCase("a__b"); // "aB"
camelCase("_id"); // "Id"
camelCase("user-id"); // "user-id"
```
