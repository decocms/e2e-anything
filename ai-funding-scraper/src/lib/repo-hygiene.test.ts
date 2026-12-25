import { describe, expect, test } from "bun:test";
import { join } from "node:path";

const root = join(import.meta.dir, "..", "..");

function git(...args: string[]) {
  const p = Bun.spawnSync(["git", ...args], { cwd: root });
  return { code: p.exitCode, out: p.stdout.toString().trim() };
}

describe("generated data is not tracked", () => {
  test("no database or outreach export files are tracked under data/", () => {
    const { out } = git("ls-files", "--", "data");
    const tracked = out.split("\n").filter(Boolean);
    const generated = tracked.filter((f) => /\.(db|sqlite|csv)$/i.test(f));
    expect(generated).toEqual([]);
  });

  test("data/ files are git-ignored", () => {
    for (const f of ["data/funding.sqlite", "data/funding.db", "data/outreach-2026-01-01.csv"]) {
      expect(git("check-ignore", "-q", "--", f).code).toBe(0);
    }
  });
});
