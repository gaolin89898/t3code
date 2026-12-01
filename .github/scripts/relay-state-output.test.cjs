const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");

for (const file of ["release.yml", "release-desktop.yml"]) {
  test(file + " does not distribute diagnostic ingest credentials", () => {
    const workflow = readFileSync(join(__dirname, "../workflows", file), "utf8");
    assert.doesNotMatch(
      workflow,
      /clientTracingToken|relay-client-tracing|T3CODE_RELAY_CLIENT_OTLP/,
    );
  });
}
