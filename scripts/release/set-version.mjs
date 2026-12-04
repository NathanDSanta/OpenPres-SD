// Writes a version into the plugin's files: package.json (X.Y.Z) and the Stream Deck manifest
// (X.Y.Z.0: Stream Deck versions have four numbers):
//   node scripts/release/set-version.mjs 0.7.1
// A pull request into main gets its release's version written in (version.yaml); a beta's
// version is only written into its build.
import { readFileSync, writeFileSync } from "node:fs";

const version = process.argv[2]?.replace(/^v/, "") ?? "";
if (!/^\d+\.\d+\.\d+$/.test(version)) {
  console.error(`not a version: "${version}" (X.Y.Z)`);
  process.exit(2);
}

const edit = (file, pattern, value) => {
  const before = readFileSync(file, "utf8");
  if (!pattern.test(before)) throw new Error(`${file}: version not found`);
  writeFileSync(file, before.replace(pattern, `$1${value}$2`));
};

edit("package.json", /("version"\s*:\s*")[^"]+(")/, version);
// The plugin's own "Version" (the first one; "Software" has a "MinimumVersion").
edit("com.nathandsanta.openpres.sdPlugin/manifest.json", /("Version"\s*:\s*")[^"]+(")/, `${version}.0`);
console.log(`version ${version}`);
