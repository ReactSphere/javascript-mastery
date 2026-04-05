// Run: node examples/functions.js

function makeCounter() {
  let n = 0;
  return () => {
    n += 1;
    return n;
  };
}

const c = makeCounter();
console.log(c(), c());

function sum(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}

console.log(sum(1, 2, 3));

(() => {
  console.log("IIFE ran");
})();
