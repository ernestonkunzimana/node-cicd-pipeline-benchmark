const fs = require("fs");
const changedFiles = fs
  .readFileSync(process.argv[2], "utf-8")
  .trim()
  .split("\n")
  .filter((f) => f);

const testMap = JSON.parse(fs.readFileSync(".github/test-selection-map.json", "utf-8"));
let runUnit = false;
let runIntegration = false;
let runE2E = false;

for (const file of changedFiles) {
  if (testMap.unitPatterns.some((p) => new RegExp(p).test(file))) runUnit = true;
  if (testMap.integrationPatterns.some((p) => new RegExp(p).test(file))) runIntegration = true;
  if (testMap.e2ePatterns.some((p) => new RegExp(p).test(file))) runE2E = true;
}

for (const file of changedFiles) {
  if (file.startsWith("tests/unit/")) runUnit = true;
  if (file.startsWith("tests/integration/")) runIntegration = true;
  if (file.startsWith("tests/e2e/")) runE2E = true;
}

if (!runUnit && !runIntegration && !runE2E) {
  runUnit = true;
  runIntegration = true;
  runE2E = true;
}

console.log("unit=" + runUnit);
console.log("integration=" + runIntegration);
console.log("e2e=" + runE2E);

const envFile = process.env.GITHUB_OUTPUT;
if (envFile) {
  fs.appendFileSync(envFile, "unit=" + runUnit + "\n");
  fs.appendFileSync(envFile, "integration=" + runIntegration + "\n");
  fs.appendFileSync(envFile, "e2e=" + runE2E + "\n");
}
