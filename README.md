<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/heleg/withstand/master/docs/src/assets/logo.svg">
    <img src="https://raw.githubusercontent.com/heleg/withstand/master/docs/src/assets/logo-light.svg" width="140">
  </picture>

  <h1>Withstand the fall of JS</h1>

  <p>
    <a href="https://heleg.github.io/withstand">Documentation</a> ·
    <a href="https://www.npmjs.com/package/withstand">npm</a>
  </p>
</div>

Lightweight, zero-dependency TypeScript utilities. Every function is a
standalone ESM export, so bundlers tree-shake away everything you don't use.

## Installation

```sh
npm i withstand
```

## Usage

```typescript
import { clamp, oneOf } from "withstand";

// Keep a value within the [min, max] range
const setVolume = (volume: number) => clamp(volume, 0, 100);

setVolume(150); // 100 — above max, cut down to max
setVolume(-20); // 0   — below min, raised to min
setVolume(42); //  42  — already in range, unchanged

// Build a reusable predicate from a list of allowed values
const isFruit = oneOf(["apple", "banana", "orange"]);

isFruit("apple"); // true
isFruit("tomato"); // false

["apple", "tomato", "banana", "potato"].filter(isFruit);
// ["apple", "banana"]
```

## React

React-specific helpers live in a separate entry point, so the main package stays
framework-agnostic. They only use React types, so nothing from React ends up in
your bundle.

```tsx
import { cssVars } from "withstand/react";

// Turn values into CSS custom properties and pass them to `style`
<div style={cssVars({ mainColor: color, gapSize: 8 }, { padding: 16 })} />;
// style: { "--main-color": color, "--gap-size": 8, padding: 16 }
```
