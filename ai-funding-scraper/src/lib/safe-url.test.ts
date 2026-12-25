import { describe, expect, test } from "bun:test";
import { safeHttpUrl } from "./safe-url";

describe("safeHttpUrl", () => {
  test("accepts http and https", () => {
    expect(safeHttpUrl("https://example.com/a?b=1")).toBe("https://example.com/a?b=1");
    expect(safeHttpUrl(" http://example.com ")).toBe("http://example.com/");
  });

  test("rejects other schemes", () => {
    for (const v of ["javascript:alert(1)", "JaVaScRiPt:alert(1)", " javascript:alert(1)", "data:text/html,x", "vbscript:x", "file:///etc/passwd"]) {
      expect(safeHttpUrl(v)).toBeUndefined();
    }
  });

  test("rejects empty and relative values", () => {
    expect(safeHttpUrl(null)).toBeUndefined();
    expect(safeHttpUrl("")).toBeUndefined();
    expect(safeHttpUrl("example.com")).toBeUndefined();
  });
});
