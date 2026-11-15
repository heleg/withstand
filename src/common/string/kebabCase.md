---
title: kebabCase
description:
  Converts camelCase or PascalCase to kebab-case, both the value and the type.
tags:
  - string
  - case
---

```typescript
kebabCase("backgroundColor"); // "background-color"
kebabCase("MainColor"); // "main-color"
```

- Each capital letter starts a new word: `"innerHTML"` → `"inner-h-t-m-l"`.
- Digits, `_` and `-` are kept: `"size2x"` → `"size2x"`.
