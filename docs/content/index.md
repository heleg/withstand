---
title: Withstand the fall of JS
description: Install withstand and import your first helpers.
---

Lightweight, zero-dependency TypeScript utilities. Every function is a
standalone ESM export, so bundlers tree-shake away everything you don't use.

## Installation

```sh
npm i withstand
```

## Usage

```typescript
import { clamp, oneOf } from "withstand";

const setVolume = (volume: number) => clamp(volume, 0, 100);

setVolume(150); // 100

const isFruit = oneOf(["apple", "banana", "orange"]);

["apple", "tomato", "banana", "potato"].filter(isFruit);
// ["apple", "banana"]
```

## React

React-specific helpers live in a separate entry point, so the main package stays
framework-agnostic. They only use React types, so nothing from React ends up in
your bundle.

```tsx
import { cssVars } from "withstand/react";

<div style={cssVars({ mainColor: color, gapSize: 8 }, { padding: 16 })} />;
```
