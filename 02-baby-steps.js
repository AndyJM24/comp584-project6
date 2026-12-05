// Skipping the Node and script paths then converting each argument from text before adding it
let total = 0;
for (let i = 2; i < process.argv.length; i++) {
  total += Number(process.argv[i]);
}
console.log(total);