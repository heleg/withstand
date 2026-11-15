---
title: sortByOrder
description:
  Returns a new array sorted by the position of each item's key in a given
  order. Items whose key is not in the order are placed at the end.
tags:
  - array
  - sort
---

```typescript
const tasks = [
  { title: "Fix bug", priority: "low" },
  { title: "Deploy", priority: "high" },
  { title: "Write docs", priority: "medium" },
  { title: "Refactor", priority: "unknown" },
  { title: "Update deps", priority: "low" },
];

const sorted = sortByOrder(
  tasks,
  ["high", "medium", "low"],
  (task) => task.priority,
);

sorted.map((task) => task.title);
// ["Deploy", "Write docs", "Fix bug", "Update deps", "Refactor"]
```
