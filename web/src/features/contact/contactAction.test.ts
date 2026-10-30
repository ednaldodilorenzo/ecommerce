import { describe, it, expect } from "vitest";
import { contactAction } from "./contactAction";
import { contactSchema, contactSubmissionSchema } from "./contactSchema";
import { toFieldErrors } from "../../validation/toFieldErrors";
const valid = {
  email: "shopper@example.com",
  name: "Alex Morgan",
  country: "BR",
  size: "M",
  marketing: false,
};
describe("contact schema and action", () => {
  it("accepts complete typed contact details", () =>
    expect(contactSchema.safeParse(valid).success).toBe(true));
  it("returns consistent field errors for unsupported values", () => {
    const parsed = contactSchema.safeParse({
      ...valid,
      email: "no",
      name: " ",
      country: "XX",
      size: "XX",
    });
    expect(parsed.success).toBe(false);
    if (!parsed.success)
      expect(Object.keys(toFieldErrors(parsed.error))).toEqual([
        "email",
        "name",
        "country",
        "size",
      ]);
  });
  it("normalizes surrounding whitespace in valid data", () => {
    expect(
      contactSchema.parse({
        ...valid,
        name: "  Alex Morgan  ",
        email: "  shopper@example.com  ",
      }),
    ).toMatchObject({ name: "Alex Morgan", email: "shopper@example.com" });
  });
  it.each([
    ["false", false],
    ["true", true],
  ] as const)("decodes FormData marketing=%s explicitly", (input, output) => {
    expect(
      contactSubmissionSchema.parse({ ...valid, marketing: input }).marketing,
    ).toBe(output);
  });
  it("rejects ambiguous marketing strings and keeps missing consent false", () => {
    expect(
      contactSubmissionSchema.safeParse({ ...valid, marketing: "yes" }).success,
    ).toBe(false);
    const { marketing: _, ...withoutMarketing } = valid;
    expect(contactSubmissionSchema.parse(withoutMarketing).marketing).toBe(
      false,
    );
  });
  it("revalidates direct submissions that bypass the client form", async () => {
    const result = await contactAction({
      request: new Request("https://example.com/form-elements", {
        method: "POST",
        body: new URLSearchParams({
          ...valid,
          marketing: "false",
          email: "invalid",
        }),
      }),
    });
    expect(result.ok).toBe(false);
    expect(result.errors.email).toBeDefined();
  });
  it("returns successful validation without persisting personal data", async () => {
    expect(
      await contactAction({
        request: new Request("https://example.com/form-elements", {
          method: "POST",
          body: new URLSearchParams({ ...valid, marketing: "false" }),
        }),
      }),
    ).toEqual({ ok: true, errors: {} });
  });
});
