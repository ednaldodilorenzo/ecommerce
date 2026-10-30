import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { createMemoryRouter } from "react-router";
import { routes } from "../../app/routes";
import { safeReturnTo } from "./guards";
import { signInDemo, expireSession, getAuthSnapshot } from "./authSession";
import { api } from "../../services/http/api";
import { products } from "../../data/demoProducts";
import { profileAction } from "../profile/profileRoutes";
import { clearDemoProfile, getProfile } from "../profile/profileService";
function args(path: string, method = "GET", body?: URLSearchParams) {
  return {
    request: new Request("https://example.com" + path, { method, body }),
    params: {},
    context: {},
  };
}
describe("public and private navigation", () => {
  beforeEach(() => {
    expireSession();
    clearDemoProfile();
    vi.spyOn(api, "get").mockResolvedValue({ data: products });
  });
  afterEach(() => {
    expireSession();
    vi.restoreAllMocks();
  });
  it("allows anonymous product search", async () => {
    const router = createMemoryRouter(routes, { initialEntries: ["/colors"] });
    try {
      await router.navigate("/search-filters?q=bottle");
      expect(router.state.location.pathname).toBe("/search-filters");
      expect(router.state.errors).toBeNull();
      expect(getAuthSnapshot().user).toBeNull();
    } finally {
      router.dispose();
    }
  });
  it.each(["/checkout", "/profile"])(
    "redirects anonymous deep links to %s back through login",
    async (path) => {
      const router = createMemoryRouter(routes, {
        initialEntries: ["/colors"],
      });
      try {
        await router.navigate(path + "?source=bag");
        expect(router.state.location.pathname).toBe("/login");
        expect(
          new URLSearchParams(router.state.location.search).get("redirectTo"),
        ).toBe(path + "?source=bag");
        expect(router.state.loaderData["profile"]).toBeUndefined();
      } finally {
        router.dispose();
      }
    },
  );
  it("returns the signed-in visitor to the requested private page", async () => {
    const router = createMemoryRouter(routes, { initialEntries: ["/colors"] });
    try {
      signInDemo();
      await router.navigate("/login?redirectTo=%2Fcheckout");
      expect(router.state.location.pathname).toBe("/checkout");
      expect(router.state.errors).toBeNull();
      expect(router.state.loaderData.checkout.user.id).toBe("demo-customer");
    } finally {
      router.dispose();
    }
  });
  it("rechecks authentication before a direct profile action", async () => {
    const get = vi.spyOn(api, "patch");
    const result = await profileAction(
      args(
        "/profile",
        "POST",
        new URLSearchParams({ name: "New name", email: "new@example.com" }),
      ),
    ).catch((e) => e);
    expect(result).toBeInstanceOf(Response);
    expect(result.status).toBe(302);
    expect(get).not.toHaveBeenCalled();
  });
  it("updates profile only while signed in and clears demo data on sign-out", async () => {
    signInDemo();
    expect(
      await profileAction(
        args(
          "/profile",
          "POST",
          new URLSearchParams({
            name: "Updated customer",
            email: "customer@example.com",
            phone: "123",
          }),
        ),
      ),
    ).toEqual({ ok: true, errors: {} });
    expect((await getProfile(new AbortController().signal)).name).toBe(
      "Updated customer",
    );
    expireSession();
    signInDemo();
    expect((await getProfile(new AbortController().signal)).name).toBe(
      "Alex Morgan",
    );
  });
  it("blocks checkout again after sign-out", async () => {
    const router = createMemoryRouter(routes, { initialEntries: ["/colors"] });
    try {
      signInDemo();
      await router.navigate("/checkout");
      expireSession();
      await router.revalidate();
      expect(router.state.location.pathname).toBe("/login");
    } finally {
      router.dispose();
    }
  });
  it.each([
    "https://evil.example",
    "//evil.example",
    "/\\evil.example",
    "javascript:alert(1)",
    "/login",
  ])("rejects unsafe login destinations: %s", (value) =>
    expect(safeReturnTo(value)).toBe("/checkout"),
  );
});
