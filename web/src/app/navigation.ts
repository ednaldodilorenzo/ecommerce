export const pagePaths = {
  Login: "/login",
  Register: "/register",
  Checkout: "/checkout",
  Profile: "/profile",
  Overview: "/",
  "Design principles": "/design-principles",
  Colors: "/colors",
  Typography: "/typography",
  "Spacing & radius": "/spacing-radius",
  Buttons: "/buttons",
  "Form elements": "/form-elements",
  "Product cards": "/product-cards",
  "Search & filters": "/search-filters",
  "Cart & checkout": "/cart-checkout",
  "Feedback & states": "/feedback-states",
  Accessibility: "/accessibility",
  "Developer guide": "/developer-guide",
} as const;
export type PageTitle = keyof typeof pagePaths;
export const getPagePath = (title: string) =>
  pagePaths[title as PageTitle] ?? "/";
export type PageHandle = { title?: PageTitle; access?: "public" | "private" };
export const navigationGroups: { title: string; items: PageTitle[] }[] = [
  { title: "GETTING STARTED", items: ["Overview", "Design principles"] },
  { title: "FOUNDATIONS", items: ["Colors", "Typography", "Spacing & radius"] },
  {
    title: "COMPONENTS",
    items: [
      "Buttons",
      "Form elements",
      "Product cards",
      "Search & filters",
      "Cart & checkout",
      "Feedback & states",
    ],
  },
  { title: "MY ACCOUNT", items: ["Checkout", "Profile"] },
  { title: "RESOURCES", items: ["Accessibility", "Developer guide"] },
];
