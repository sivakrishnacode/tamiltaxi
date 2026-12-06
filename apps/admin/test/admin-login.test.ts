import { describe, expect, it } from "vitest";

import { emailError, newPasswordError } from "@/lib/admin-login";

describe("admin sign-in rules", () => {
  it("takes a plain email, with spaces around it", () => {
    expect(emailError("owner@example.com")).toBeNull();
    expect(emailError("  Owner@Example.co.in ")).toBeNull();
    expect(emailError("")).toBe("Enter an email");
    expect(emailError("owner@example")).toBe("Enter a valid email");
    expect(emailError("owner example.com")).toBe("Enter a valid email");
    expect(emailError(`${"a".repeat(250)}@b.in`)).toBe("Enter a valid email");
  });

  it("new passwords: 8 to 128 characters, like the API", () => {
    expect(newPasswordError("1234567")).toBe("The password needs at least 8 characters");
    expect(newPasswordError("12345678")).toBeNull();
    expect(newPasswordError("x".repeat(128))).toBeNull();
    expect(newPasswordError("x".repeat(129))).toBe("The password can have at most 128 characters");
  });
});
