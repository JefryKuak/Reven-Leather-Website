import { spawn } from "node:child_process";

const npmCommand = process.platform === "win32" ? "npm.cmd" : "npm";
const processes = ["server", "client"].map((workspace) =>
  spawn(npmCommand, ["run", "dev", `--workspace=${workspace}`], {
    stdio: "inherit",
  }),
);

function stop(exitCode = 0) {
  for (const child of processes) {
    if (!child.killed) child.kill("SIGTERM");
  }
  process.exit(exitCode);
}

process.on("SIGINT", () => stop());
process.on("SIGTERM", () => stop());

for (const child of processes) {
  child.on("exit", (code) => {
    if (code && code !== 0) stop(code);
  });
}
