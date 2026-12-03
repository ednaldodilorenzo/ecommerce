import type {
  RouteObject,
  LoaderFunctionArgs,
  ActionFunctionArgs,
} from "react-router";
import { pagePaths } from "../navigation";
import { RouteError } from "../../pages/RouteError";
import { loginLoader } from "../../features/auth/guards";
// Data requests and page imports can start in parallel.
const lazyCatalogLoader = async (args: LoaderFunctionArgs) =>
  (await import("../loaders")).catalogLoader(args);
const lazyContactAction = async (args: ActionFunctionArgs) =>
  (await import("../../features/contact/contactAction")).contactAction(args);

export const publicRoutes: RouteObject[] = [
  {
    id: "overview",
    index: true,
    lazy: async () => ({
      Component: (await import("../../pages/OverviewPage")).default,
    }),
    loader: lazyCatalogLoader,
    handle: { title: "Overview" },
  },
  {
    id: "design-principles",
    path: pagePaths["Design principles"],
    lazy: async () => ({
      Component: (await import("../../pages/DesignPrinciplesPage")).default,
    }),
    handle: { title: "Design principles" },
  },
  {
    id: "colors",
    path: pagePaths.Colors,
    lazy: async () => ({
      Component: (await import("../../pages/ColorsPage")).default,
    }),
    handle: { title: "Colors" },
  },
  {
    id: "typography",
    path: pagePaths.Typography,
    lazy: async () => ({
      Component: (await import("../../pages/TypographyPage")).default,
    }),
    handle: { title: "Typography" },
  },
  {
    id: "spacing-radius",
    path: pagePaths["Spacing & radius"],
    lazy: async () => ({
      Component: (await import("../../pages/SpacingRadiusPage")).default,
    }),
    handle: { title: "Spacing & radius" },
  },
  {
    id: "buttons",
    path: pagePaths.Buttons,
    lazy: async () => ({
      Component: (await import("../../pages/ButtonsPage")).default,
    }),
    handle: { title: "Buttons" },
  },
  {
    id: "form-elements",
    path: pagePaths["Form elements"],
    lazy: async () => ({
      Component: (await import("../../pages/FormElementsPage")).default,
    }),
    action: lazyContactAction,
    handle: { title: "Form elements" },
  },
  {
    id: "product-cards",
    path: pagePaths["Product cards"],
    lazy: async () => ({
      Component: (await import("../../pages/ProductCardsPage")).default,
    }),
    loader: lazyCatalogLoader,
    handle: { title: "Product cards" },
  },
  {
    id: "search-filters",
    path: pagePaths["Search & filters"],
    lazy: async () => ({
      Component: (await import("../../pages/SearchFiltersPage")).default,
    }),
    loader: lazyCatalogLoader,
    handle: { title: "Search & filters" },
  },
  {
    id: "cart-checkout",
    path: pagePaths["Cart & checkout"],
    lazy: async () => ({
      Component: (await import("../../pages/CartCheckoutPage")).default,
    }),
    loader: lazyCatalogLoader,
    handle: { title: "Cart & checkout" },
  },
  {
    id: "feedback-states",
    path: pagePaths["Feedback & states"],
    lazy: async () => ({
      Component: (await import("../../pages/FeedbackStatesPage")).default,
    }),
    handle: { title: "Feedback & states" },
  },
  {
    id: "accessibility",
    path: pagePaths.Accessibility,
    lazy: async () => ({
      Component: (await import("../../pages/AccessibilityPage")).default,
    }),
    handle: { title: "Accessibility" },
  },
  {
    id: "developer-guide",
    path: pagePaths["Developer guide"],
    lazy: async () => ({
      Component: (await import("../../pages/DeveloperGuidePage")).default,
    }),
    handle: { title: "Developer guide" },
  },
  {
    id: "login",
    path: pagePaths.Login,
    loader: loginLoader,
    lazy: async () => ({
      Component: (await import("../../pages/LoginPage")).default,
    }),
    handle: { title: "Login", access: "public" },
  },
  {
    id: "register",
    path: pagePaths.Register,
    action: async (args: ActionFunctionArgs) =>
      (await import("../../features/signup/SignupRoutes")).signupAction(
        args,
      ),
    lazy: async () => ({
      Component: (await import("../../features/signup/SignupPage")).default,
    }),
    handle: { title: "Register", access: "public" },
  },
  {
    id: "not-found",
    path: "*",
    loader: () => {
      throw new Response("Not found", { status: 404 });
    },
    Component: RouteError,
  },
];
