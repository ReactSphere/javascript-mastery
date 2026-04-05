# Advanced Functions & Concepts

## Allocation & Deallocation

In JS, memory allocation/deallocation is handled by the runtime via garbage collection.

Practical tips:

- avoid keeping unnecessary references
- clear timers and event listeners
- beware of large caches that never evict

## Constructors

Constructor functions are called with `new`.

```js
function Point(x, y) {
  this.x = x;
  this.y = y;
}

const p = new Point(1, 2);
console.log(p);
```

## Generator Function

Generators produce values over time.

```js
function* range(n) {
  for (let i = 0; i < n; i += 1) {
    yield i;
  }
}

for (const v of range(3)) {
  console.log(v); // 0,1,2
}
```

## Currying

Transform a function of many args into chained single-arg calls.

```js
const curryAdd = (a) => (b) => (c) => a + b + c;
console.log(curryAdd(1)(2)(3)); // 6
```

## Callback Function (Advanced)

Error-first callbacks (Node-style):

```js
function doWork(cb) {
  setTimeout(() => {
    cb(null, "ok");
  }, 10);
}

doWork((err, value) => {
  if (err) return console.error(err);
  console.log(value);
});
```
