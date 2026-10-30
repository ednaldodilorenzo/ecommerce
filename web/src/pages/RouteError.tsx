import { ApiError } from "../services/http/ApiError";
import { Link, isRouteErrorResponse, useRouteError } from "react-router";
export function RouteError() {
  const error = useRouteError();
  const missing = isRouteErrorResponse(error) && error.status === 404;
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center gap-5 p-8">
      <span className="text-sm font-semibold text-primary">COMMERCE UI</span>
      <h1 className="text-4xl font-semibold">
        {missing ? "Page not found" : "Something went wrong"}
      </h1>
      <p className="text-sm text-muted">
        {missing
          ? "This page is not part of the design system."
          : error instanceof ApiError
            ? error.message
            : "We could not load this page. Return to the overview and try again."}
      </p>
      <Link
        className="w-fit rounded-control bg-primary px-5 py-3 text-sm text-white"
        to="/"
      >
        Back to overview
      </Link>
    </main>
  );
}
