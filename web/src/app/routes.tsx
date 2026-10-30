import type { RouteObject } from "react-router";
import App from "../App";
import { RouteError } from "../pages/RouteError";
import { PageLoading } from "../components/feedback/PageLoading";
import { PublicLayout } from "../layouts/PublicLayout";
import { publicRoutes } from "./routes/publicRoutes";
import { privateRoutes } from "./routes/privateRoutes";
export const routes: RouteObject[] = [
  {
    id: "design-system",
    path: "/",
    Component: App,
    ErrorBoundary: RouteError,
    HydrateFallback: PageLoading,
    children: [
      {
        id: "public",
        Component: PublicLayout,
        handle: { access: "public" },
        children: publicRoutes,
      },
      ...privateRoutes,
    ],
  },
];
