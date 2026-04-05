// Run: node examples/arrays.js

const nums = [2, 10, 1];
console.log("default sort:", [...nums].sort());
console.log("numeric sort:", [...nums].sort((a, b) => a - b));

const mapped = nums.map((x) => x * 2);
console.log("map:", mapped);

const filtered = nums.filter((x) => x > 1);
console.log("filter:", filtered);

const reduced = nums.reduce((acc, x) => acc + x, 0);
console.log("reduce sum:", reduced);

nums.forEach((x) => console.log("forEach:", x));
