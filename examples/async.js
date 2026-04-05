// Run: node examples/async.js

async function main() {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
  const data = await res.json();
  console.log(data);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
