import { afterEach, beforeEach, describe, it, expect } from "vitest";
import { signInDemo, expireSession } from "../auth/authSession";
import { clearDemoProfile, getProfile } from "./profileService";
import { profileAction } from "./profileRoutes";
import { profileSchema } from "./profileSchema";
import { toFieldErrors } from "../../validation/toFieldErrors";
function request(values: Record<string, string>) {
  return {
    request: new Request("https://example.com/profile", {
      method: "POST",
      body: new URLSearchParams(values),
    }),
  };
}
describe("profile schema shared by resolver and action", () => {
  beforeEach(() => {
    signInDemo();
    clearDemoProfile();
  });
  afterEach(() => expireSession());
  it("uses identical messages in the schema and the action and rejects invalid saves", async () => {
    const values = { name: " ", email: "invalid", phone: "0".repeat(31) };
    const parsed = profileSchema.safeParse(values);
    expect(parsed.success).toBe(false);
    if (parsed.success) throw Error("Expected failure");
    expect(await profileAction(request(values))).toEqual({
      ok: false,
      errors: toFieldErrors(parsed.error),
    });
    expect((await getProfile(new AbortController().signal)).name).toBe(
      "Alex Morgan",
    );
  });
  it("saves normalized parsed data rather than the raw submission", async () => {
    const values = {
      name: "  Updated Customer  ",
      email: "  customer@example.com  ",
      phone: " 123 ",
    };
    expect(await profileAction(request(values))).toEqual({
      ok: true,
      errors: {},
    });
    expect(await getProfile(new AbortController().signal)).toEqual({
      name: "Updated Customer",
      email: "customer@example.com",
      phone: "123",
    });
  });
  it("infers a profile with optional empty phone content and strips unknown properties", () => {
    expect(
      profileSchema.parse({
        name: "Alex",
        email: "alex@example.com",
        phone: "",
        role: "admin",
      }),
    ).toEqual({ name: "Alex", email: "alex@example.com", phone: "" });
  });
});
