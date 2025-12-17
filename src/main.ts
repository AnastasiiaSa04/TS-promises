import {
  runSequentialPromises,
  processStrings,
  runParallelWithError,
  processNumbers
} from "./tasks.js";

async function main() {
  console.log("Task 1:");
  await runSequentialPromises();

  console.log("\nTask 2:");
  await processStrings(["hello", "world", "typescript"]);

  console.log("\nTask 3:");
  await runParallelWithError();

  console.log("\nTask 4:");
  await processNumbers([300, 1000, 500]);
}

main();
