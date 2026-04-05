# Core Concepts

## Pure Function

Pure functions:

- same input => same output
- no side effects (no mutation of external state)

```js
const add = (a, b) => a + b; // pure
```

Impure example:

```js
let total = 0;
function addToTotal(x) {
  total += x; // side effect
}
```

## Prototype

JavaScript uses prototypal inheritance.

```js
const animal = {
  speak() {
    return "...";
  },
};

const dog = Object.create(animal);
dog.speak = function () {
  return "woof";
};

console.log(dog.speak());
console.log(Object.getPrototypeOf(dog) === animal); // true
```

## Local Storage & Session Storage

Browser-only APIs:

- `localStorage`: persists across browser restarts
- `sessionStorage`: cleared when the tab is closed

```js
// Browser
localStorage.setItem("theme", "dark");
console.log(localStorage.getItem("theme"));
localStorage.removeItem("theme");
```

These are not available in Node.js without a polyfill.

## Call, Apply, Bind

Control the `this` value.

```js
function show(prefix) {
  return `${prefix}${this.x}`;
}

const obj = { x: 10 };
console.log(show.call(obj, "x="));
console.log(show.apply(obj, ["x="]));

const bound = show.bind(obj, "x=");
console.log(bound());
```

## Map

`Map` is a key-value collection where keys can be any type.

```js
const m = new Map();
m.set({ id: 1 }, "value");
m.set("k", 123);

console.log(m.get("k"));
console.log(m.size);
```

## Set

`Set` stores unique values.

```js
const s = new Set([1, 1, 2]);
console.log([...s]); // [1,2]
```

## First-class Function

Functions can be:

- assigned to variables
- passed as arguments
- returned from other functions

```js
const ops = {
  add: (a, b) => a + b,
  mul: (a, b) => a * b,
};
```

## Math Functions

Useful `Math` APIs:

- `Math.floor`, `Math.ceil`, `Math.round`, `Math.trunc`
- `Math.random`
- `Math.max`, `Math.min`
- `Math.pow` (or `**`), `Math.sqrt`
- `Number.isNaN`, `Number.isFinite`

```js
const r01 = Math.random(); // [0,1)
const r1to6 = Math.floor(Math.random() * 6) + 1;
console.log(r1to6);
```
