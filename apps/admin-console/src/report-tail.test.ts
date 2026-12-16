import { expect, test } from "vitest";
import { reportTail } from "../scripts/report-tail.mjs";

test("saved diagnostics keep file locations without the checkout path", () => {
  const root = process.cwd();
  const output = `RUN v4 ${root}\n  at ${root}/src/page.ts:7\n${root}/logs`;
  expect(reportTail(output)).toBe("RUN v4 .\n  at ./src/page.ts:7\n./logs");
});
