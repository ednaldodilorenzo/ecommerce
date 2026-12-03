import type {
  RouteObject,
  LoaderFunctionArgs,
  ActionFunctionArgs,
} from "react-router";
import { PrivateLayout } from "../../layouts/PrivateLayout";
import { privateLoader } from "../../features/auth/guards";
import { pagePaths } from "../navigation";
export const privateRoutes: RouteObject[] = [
  {
    id: "private",
    Component: PrivateLayout,
    loader: privateLoader,
    handle: { access: "private" },
    children: [
      {
        id: "checkout",
        path: pagePaths.Checkout,
        loader: async (args: LoaderFunctionArgs) =>
          (
            await import("../../features/checkout/checkoutLoader")
          ).checkoutLoader(args),
        lazy: async () => ({
          Component: (await import("../../pages/CheckoutPage")).default,
        }),
        handle: { title: "Checkout", access: "private" },
      },
      {
        id: "profile",
        path: pagePaths.Profile,
        loader: async (args: LoaderFunctionArgs) =>
          (await import("../../features/profile/profileRoutes")).profileLoader(
            args,
          ),
        action: async (args: ActionFunctionArgs) =>
          (await import("../../features/profile/profileRoutes")).profileAction(
            args,
          ),
        lazy: async () => ({
          Component: (await import("../../features/profile/ProfilePage")).default,
        }),
        handle: { title: "Profile", access: "private" },
      },
    ],
  },
];
