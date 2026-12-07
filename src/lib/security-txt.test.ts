import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { profile, siteUrl } from "@/data/portfolio";

// public/.well-known/security.txt (RFC 9116): who to tell about a security problem.
const file = readFileSync(join(import.meta.dir, "../../public/.well-known/security.txt"), "utf8");

const field = (name: string) =>
  file
    .split(/\r?\n/)
    .filter((line) => line.startsWith(`${name}: `))
    .map((line) => line.slice(name.length + 2));

describe("security.txt", () => {
  test("the contact is the site's public email", () => {
    expect(field("Contact")).toEqual([`mailto:${profile.email}`]);
  });

  test("it has not expired, and expires within a year as the RFC recommends (renew it every year)", () => {
    const expires = field("Expires");
    // Exactly once, as an RFC 3339 date-time (RFC 9116, section 2.5.5).
    expect(expires).toHaveLength(1);
    expect(expires[0]).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/);
    const daysLeft = (Date.parse(expires[0]) - Date.now()) / 86_400_000;
    expect(daysLeft).toBeGreaterThan(0);
    expect(daysLeft).toBeLessThanOrEqual(366);
  });

  test("its canonical address is on the site's own domain", () => {
    expect(field("Canonical")).toContain(`${siteUrl}/.well-known/security.txt`);
  });
});
