# OOP & Performance

## Stack Overflow & Stack Underflow

- Stack overflow: too many nested calls (often recursion).
- Stack underflow: popping from an empty stack (data-structure concept).

```js
// Stack overflow example (do NOT run):
// (function f(){ f(); })();
```

## Object

Objects can be created via literals, `Object.create`, or constructors/classes.

## Class

Classes are syntax over prototypes.

```js
class Person {
  constructor(name) {
    this.name = name;
  }
  greet() {
    return `Hi ${this.name}`;
  }
}

const p = new Person("A");
console.log(p.greet());
```

## Deep Copy vs Shallow Copy

- Shallow copy copies top-level references.
- Deep copy copies nested data.

```js
const obj = { a: { b: 1 } };
const shallow = { ...obj };
shallow.a.b = 2;
console.log(obj.a.b); // 2 (shared)
```

Deep copy options:

- `structuredClone(obj)` (modern runtimes)
- `JSON.parse(JSON.stringify(obj))` (loses types like Date, Map, undefined)

## Instance

An instance is an object created from a class/constructor.

```js
function User(name) {
  this.name = name;
}
const u = new User("Sam");
```

## Memoization

Cache results of expensive calls.

```js
function memoize1(fn) {
  const cache = new Map();
  return (x) => {
    if (cache.has(x)) return cache.get(x);
    const v = fn(x);
    cache.set(x, v);
    return v;
  };
}

const slowSquare = (x) => {
  // pretend expensive
  return x * x;
};

const fastSquare = memoize1(slowSquare);
console.log(fastSquare(10));
console.log(fastSquare(10)); // cached
```
