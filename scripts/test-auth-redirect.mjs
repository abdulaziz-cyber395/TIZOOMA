import assert from "node:assert/strict";
import test from "node:test";
import { getSafeAuthRedirect } from "../src/lib/auth-redirect.ts";

test("allows current private app routes and the password reset page", () => {
  for (const path of ["/", "/habits", "/calendar", "/statistics", "/auth/reset-password", "/settings"]) {
    assert.equal(getSafeAuthRedirect(path), path);
  }
});

test("rejects external, malformed, and unlisted redirects", () => {
  for (const path of ["https://example.com", "//example.com", "/\\example.com", "/admin"]) {
    assert.equal(getSafeAuthRedirect(path), "/");
  }
});
