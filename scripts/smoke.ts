import { spawn } from "bun";

const port = "4310";
const child = spawn({
  cmd: ["bun", "run", "scripts/serve.ts"],
  env: { ...process.env, PORT: port },
  stdout: "pipe",
  stderr: "pipe",
});

await Bun.sleep(300);

try {
  const response = await fetch(`http://127.0.0.1:${port}/README.md`);

  if (!response.ok) {
    throw new Error(`Expected 200, received ${response.status}`);
  }

  const body = await response.text();

  if (!body.includes("Google API Client Library for JavaScript")) {
    throw new Error("README content did not match expected text.");
  }

  console.log("Smoke check passed.");
} finally {
  child.kill();
  await child.exited;
}
