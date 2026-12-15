import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

const bin = new URL("../bin/ara502", import.meta.url).pathname;

test("CLI --version, demo, margem e grafico", () => {
  assert.match(execFileSync(bin, ["--version"], { encoding: "utf-8" }), /ara502 1\.0\.0/);
  assert.match(execFileSync(bin, ["demo"], { encoding: "utf-8" }), /Varejo & Lojas/);
  assert.match(execFileSync(bin, ["margem", "59.9", "28"], { encoding: "utf-8" }), /53,3%/);
  assert.match(execFileSync(bin, ["grafico"], { encoding: "utf-8" }), /<svg/);
});
