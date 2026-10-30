import { Layers, Box } from "lucide-react";
export function PageHeader({ page }: { page: string }) {
  return (
    <>
      <div className="page-kicker">
        <span className="tiny-logo">
          <Layers size={12} />
        </span>{" "}
        COMMERCE UI <span>/</span>{" "}
        {page === "Overview"
          ? "THE FOUNDATION FOR BETTER SHOPPING"
          : page.toUpperCase()}
      </div>
      <div className="page-title-row">
        <h1>
          {page === "Overview" ? (
            <>
              Good design.
              <br />
              Better shopping.
            </>
          ) : (
            page
          )}
        </h1>
        {page === "Overview" && (
          <div className="hero-mark">
            <div />
            <div />
            <div />
            <Box size={42} />
          </div>
        )}
      </div>
      <p className="intro">
        {page === "Overview"
          ? "A considered design system for your ecommerce. Consistent foundations, flexible components, and thoughtful details — built with React and TypeScript."
          : (
              {
                Login:
                  "Sign in to complete your purchase or manage your profile.",
                Checkout:
                  "Your shopping bag is ready. Review your items in a signed-in session.",
                Profile:
                  "Manage your personal details in your private account area.",
                Colors:
                  "A purposeful palette. Consistent meaning across every interaction.",
                Typography:
                  "Clear hierarchy, comfortable reading, and space for your products to speak.",
                Buttons:
                  "Clear actions with consistent states, sizing, and feedback.",
                "Product cards":
                  "Everything shoppers need to make a confident choice.",
                "Cart & checkout":
                  "Keep totals transparent and the next step clear.",
                "Form elements":
                  "Helpful labels, clear validation, and comfortable touch targets.",
                "Search & filters":
                  "Help people find the right product without losing their place.",
                "Feedback & states":
                  "Make progress, outcomes, and next steps easy to understand.",
              } as Record<string, string>
            )[page] ||
            "Practical foundations for a consistent, accessible shopping experience."}
      </p>
    </>
  );
}
