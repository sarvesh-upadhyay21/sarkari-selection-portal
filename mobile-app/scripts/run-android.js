const { spawnSync } = require("child_process");
const os = require("os");
const path = require("path");

const args = ["react-native", "run-android", ...process.argv.slice(2)];

if (process.platform === "win32") {
  const cacheDir = path.join(
    process.env.LOCALAPPDATA || os.tmpdir(),
    "sarkari-rn-gradle-cache"
  );
  args.push("--extra-params", `--project-cache-dir=${cacheDir}`);
}

const result = spawnSync("npx", args, {
  stdio: "inherit",
  shell: process.platform === "win32",
});

process.exit(result.status ?? 1);
