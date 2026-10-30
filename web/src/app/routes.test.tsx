import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import {
  createMemoryRouter,
  isRouteErrorResponse,
  matchRoutes,
} from "react-router";
import { renderToString } from "react-dom/server";
import { RouterProvider } from "react-router/dom";
import { Provider } from "react-redux";
import { routes } from "./routes";
import { pagePaths } from "./navigation";
import { store } from "./store";

import { api } from "../services/http/api";
import { products } from "../data/demoProducts";
describe("nested documentation routes", () => {
  beforeEach(() => {
    vi.spyOn(api, "get").mockResolvedValue({ data: products });
  });
  afterEach(() => vi.restoreAllMocks());

  it("navigates to every section and renders its page inside the shared layout", async () => {
    const router = createMemoryRouter(routes, { initialEntries: ["/colors"] });
    try {
      for (const [title, path] of Object.entries(pagePaths).filter(
        ([title]) => !["Checkout", "Profile"].includes(title),
      )) {
        await router.navigate(path);
        expect(router.state.errors).toBeNull();
        expect(router.state.matches.map((m) => m.route.id)[0]).toBe(
          "design-system",
        );
        expect(router.state.matches.at(-1)?.route.handle.title).toBe(title);
        const html = renderToString(
          <Provider store={store}>
            <RouterProvider router={router} />
          </Provider>,
        );
        expect(html).toContain('class="sidebar');
        expect(html).toContain('class="page-footer"');
        expect(html).toContain("<h1>");
      }
    } finally {
      router.dispose();
    }
  });
  it("loads catalog data on direct URLs while retaining filter parameters", async () => {
    const router = createMemoryRouter(routes, { initialEntries: ["/colors"] });
    try {
      await router.navigate("/search-filters?category=Lifestyle&q=bottle");
      expect(router.state.location.search).toBe("?category=Lifestyle&q=bottle");
      expect(router.state.loaderData["search-filters"].products).toHaveLength(
        3,
      );
      const html = renderToString(
        <Provider store={store}>
          <RouterProvider router={router} />
        </Provider>,
      );
      expect(html).toContain("Everyday insulated bottle");
      expect(html).not.toContain("Studio wireless headphones");
    } finally {
      router.dispose();
    }
  });
  it("keeps the contact action attached to the form page without requiring catalog data", () => {
    const match = matchRoutes(routes, "/form-elements")!.at(-1)!.route;
    expect(typeof match.action).toBe("function");
    expect(match.loader).toBeUndefined();
  });
  it("returns the shared 404 error boundary for an unknown URL", async () => {
    const router = createMemoryRouter(routes, { initialEntries: ["/colors"] });
    try {
      await router.navigate("/does-not-exist");
      const error = router.state.errors?.["design-system"];
      expect(isRouteErrorResponse(error)).toBe(true);
      expect((error as { status: number }).status).toBe(404);
    } finally {
      router.dispose();
    }
  });
});
