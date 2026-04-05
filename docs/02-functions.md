# JavaScript Functions

## JS Functions

Functions are reusable blocks of code.

```js
function add(a, b) {
  return a + b;
}

console.log(add(2, 3)); // 5
```

## Anonymous Function

Functions without a name, often used as callbacks.

```js
setTimeout(function () {
  console.log("later");
}, 10);
```

## Arrow Function

Arrow functions:

- are expressions
- do not have their own `this`, `arguments`
- cannot be used as constructors

```js
const add = (a, b) => a + b;
const square = (x) => x * x;
```

## Function Expression

A function assigned to a variable.

```js
const greet = function (name) {
  return `Hi, ${name}`;
};
```

Named function expression (useful for stack traces):

```js
const factorial = function fact(n) {
  if (n <= 1) return 1;
  return n * fact(n - 1);
};
```

## What is Scope?

Scope determines where variables are accessible.

- Global scope
- Function scope (`var`)
- Block scope (`let`, `const`)

```js
{
  let x = 1;
}
// console.log(x); // ReferenceError
```

## Lexical Environment / Lexical Scope

Lexical scope means a function "remembers" the scope where it was defined.

```js
const outer = 1;

function f() {
  console.log(outer);
}

f(); // 1
```

## Recursion

A function calling itself.

```js
function sumTo(n) {
  if (n <= 0) return 0;
  return n + sumTo(n - 1);
}

console.log(sumTo(4)); // 10
```

Avoid deep recursion in JS when `n` can be large (risk: stack overflow). Consider loops.

## Callback Function

A callback is a function passed into another function.

```js
function withLog(fn) {
  return (...args) => {
    console.log("calling with", args);
    return fn(...args);
  };
}

const add = (a, b) => a + b;
console.log(withLog(add)(1, 2));
```

## IIFE (Self-invoking Function)

Immediately Invoked Function Expression.

```js
(function () {
  const secret = 42;
  console.log("init", secret);
})();
```

With arrow:

```js
(() => {
  // initialization
})();
```

## Rest Parameter & Spread Operator

Rest collects remaining arguments into an array.

```js
function sum(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}

console.log(sum(1, 2, 3)); // 6
```

Spread expands iterables.

```js
const a = [1, 2];
const b = [0, ...a, 3];
console.log(b); // [0,1,2,3]

const obj = { a: 1, b: 2 };
const copy = { ...obj, b: 999 };
```
