---
title: cssVars
description:
  Converts an object of values into CSS custom properties (`--kebab-case` keys)
  and optionally merges them with a React style object.
tags:
  - react
  - css
---

```tsx
import { cssVars } from "withstand/react";

<div style={cssVars({ mainColor: color, gapSize: gap })} />;
// style: { "--main-color": color, "--gap-size": gap }
```

```css
div {
  color: var(--main-color);
  gap: calc(var(--gap-size) * 1px);
}
```

## Combining with regular styles

The second argument is a `CSSProperties` object merged after the variables. It's
a shortcut for an element that needs both CSS variables and regular inline
styles:

```tsx
<div style={cssVars({ mainColor: color }, { padding: 8 })} />
```

At runtime this is the same as spreading manually:

```tsx
<div style={{ ...cssVars({ mainColor: color }), padding: 8 }} />
```

Both produce `{ "--main-color": color, padding: 8 }` and are type-checked
against `CSSProperties`. Style keys always come last, so they win on key
collisions.
