# Commerce UI 2.0

React + TypeScript ecommerce design system with interactive documentation.

## Stack

- React Router **8.5.1**, Data Mode with route.lazy and separate page bundles
- Axios **1.21.0**, configured HTTP client and catalog service
- Tailwind CSS **4.3.3**, integrated through @tailwindcss/vite
- React Hook Form **7.91.0**, Zod **4.6.7** and @hookform/resolvers **6.0.2**
- Redux Toolkit **2.13.0** and React Redux **9.3.1**
- React 19, TypeScript, Vite

## Get started

Use Node.js 22.12+.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite.

```sh
npm test
npm run build
```

## Project structure

Every page and every React component lives in its own TSX file.
Barrel files only re-export components; they do not contain implementations.

```text
src/
  App.tsx                            UI provider + shared layout
  main.tsx                           Redux Provider + RouterProvider
  app/
    routes/publicRoutes.ts           Catalog, examples and login
    routes/privateRoutes.ts          Checkout and profile
    router.ts                        Instantiates createBrowserRouter(routes)
    routes.tsx                       Parent layout + lazy child page imports
    navigation.ts                    Paths, page titles, navigation groups
    loaders.ts                       Catalog loader and its result type
    store.ts                         Redux store and typed hooks
  layouts/
    DesignSystemLayout.tsx           Sidebar, topbar, header, Outlet, feedback
  pages/
    OverviewPage.tsx
    DesignPrinciplesPage.tsx
    ColorsPage.tsx
    TypographyPage.tsx
    SpacingRadiusPage.tsx
    ButtonsPage.tsx
    FormElementsPage.tsx
    ProductCardsPage.tsx
    SearchFiltersPage.tsx
    CartCheckoutPage.tsx
    FeedbackStatesPage.tsx
    AccessibilityPage.tsx
    DeveloperGuidePage.tsx
    RouteError.tsx
  components/
    ui/                              Button, Input, Select, RadioGroup, Checkbox, QuantityStepper
    forms/                           One typed useController adapter per TSX file
    product/                         ProductArt.tsx, ProductCard.tsx
    layout/                          Sidebar.tsx, Topbar.tsx, PageHeader.tsx, PageFooter.tsx
    feedback/                        Toast.tsx, NavigationProgress.tsx, PageLoading.tsx
    storefront/                      StorefrontPreview.tsx
    index.ts                         Public re-exports only
  features/
    cart/                            CartDrawer.tsx, CartItem.tsx, CartSummary.tsx, EmptyCart.tsx, cartSlice.ts
    wishlist/                        ConnectedProductCard.tsx, wishlistSlice.ts
    contact/                         ContactForm.tsx, contactAction.ts
  context/                           UiContext.ts + UiProvider.tsx
  hooks/                             useUi.ts
  data/                              Color tokens and component example
  services/
    catalog.ts                       Catalog requests and response validation
    http/api.ts                      Shared Axios instance
    http/ApiError.ts                 Safe application error
    http/normalizeApiError.ts        Timeout, HTTP and network error mapping
  config/env.ts                      API environment configuration
  data/products.json                 Demo catalog fetched over HTTP
  styles.css                         Tailwind theme and layout styles
```

## Route organization

The router instance imports the route definitions from app/routes.tsx.
The root route mounts App and DesignSystemLayout; its Outlet renders the
matched page component. There is no page-switching conditional in App.

Only Overview, Product Cards, Search & Filters and Cart & Checkout use
catalogLoader. Form Elements owns contactAction. The root owns the error
boundary and hydration fallback. Route handles supply the active page title.

Navigation keeps the shared layout, notification provider and cart drawer
mounted. URL paths, query parameters and Redux persistence are preserved.

To add a section:

1. Create one component in pages/YourPage.tsx.
2. Register its path/title in app/navigation.ts.
3. Add its dynamic import to a child route in app/routes.tsx.
4. Attach a loader or action only if the page needs one.

## Lazy page loading

All documentation pages, login, checkout and profile use route.lazy instead of eager imports.
The root layout, fallback and error boundary remain available immediately.

```tsx
{
  path: '/colors',
  lazy: async () => ({
    Component: (await import('../pages/ColorsPage')).default,
  }),
  handle: { title: 'Colors' },
}
```

Catalog-loader and contact-action wrappers import their implementations on demand.
The router can start the loader alongside the page import, rather than waiting
for the component module to finish loading. NavigationProgress covers pending
navigations; PageLoading covers initial hydration and RouteError handles failures.
The Vite production build emits separate page chunks and a .vite/manifest.json.
No React.lazy/Suspense wrapper is needed for these Data Mode route modules.

## Axios and backend configuration

The project starts in demo mode without any environment setup.
The demo catalog is fetched over HTTP from a bundled JSON asset by Axios.

To use your backend, copy .env.example to .env.local, then set:

```dotenv
VITE_USE_DEMO_API=false
VITE_API_BASE_URL=http://localhost:8080/api
```

Restart the dev server after changing these values. Vite substitutes these
settings at build time, so rebuild the deployed app after changing them.

getProducts() requests GET /catalog/products relative to the configured base URL,
for example http://localhost:8080/api/catalog/products. This endpoint is a starter
contract: adjust it to match your gateway and controller paths. The response
must be a Product[] array; map paginated/enveloped backend responses in catalog.ts.
If frontend and backend use different origins, configure CORS on your gateway.

The shared Axios client sets Accept: application/json and a 15-second timeout.
It normalizes HTTP/network errors, preserves Axios cancellations, and does not
automatically retry requests. Loaders forward request.signal to Axios, allowing
obsolete requests to be cancelled when navigation changes.
No access token is embedded or persisted to browser storage. Keycloak supplies
short-lived tokens in memory for requests marked requireAuth.
VITE_ values are public frontend configuration and must not contain secrets.

## Public and private pages

| Route                           | Access  | Behavior                                              |
| ------------------------------- | ------- | ----------------------------------------------------- |
| /search-filters, /product-cards | Public  | Search and add to bag without login                   |
| /cart-checkout                  | Public  | Documentation example and bag controls                |
| /login                          | Public  | Sign-in screen; returns to requested route            |
| /checkout                       | Private | Requires a session before showing checkout            |
| /profile                        | Private | Requires a session before reading or updating profile |
| Other documentation sections    | Public  | Browse without login                                  |

app/routes.tsx composes publicRoutes and privateRoutes beneath the common shell.
PublicLayout renders public content. PrivateLayout renders protected content and
reacts to sign-out. A private parent loader checks the session; private child
loaders and actions check it independently before accessing protected data,
because nested route loaders can run in parallel.

Clicking checkout as a guest redirects to /login?redirectTo=%2Fcheckout.
After login, the router returns to checkout and Redux preserves the shopping bag.
Return destinations are limited to local paths to avoid external redirects.
Sign-out returns to the public catalog, clears demo profile data and preserves the bag.

### Demo authentication (default)

VITE_AUTH_MODE=demo uses a clearly labeled fixed demonstration account.
No password is collected. A sessionStorage marker preserves the simulated login
within the browser tab. This marker is not proof of identity and cannot protect
a backend. Profile changes are held in memory and reset on reload or sign-out.
This mode is for reviewing the UX and route organization only.

### Keycloak authentication

Set these values in .env.local and restart Vite:

```dotenv
VITE_AUTH_MODE=keycloak
VITE_KEYCLOAK_URL=http://localhost:8380
VITE_KEYCLOAK_REALM=ecommerce
VITE_KEYCLOAK_CLIENT_ID=shop-web
VITE_USE_DEMO_API=false
VITE_API_BASE_URL=http://localhost:8080/api
```

Use a public SPA client with Standard Flow enabled and PKCE S256.
Configure its Valid Redirect URIs, Valid Post Logout Redirect URIs, and Web Origins
for the frontend origin (for example http://localhost:5173/* and
http://localhost:5173). Use the actual port printed by Vite. Configure the deployed
origin separately when publishing.

The Keycloak adapter initializes with check-sso before router creation, allowing
public browsing without forcing login. Sign-in redirects to Keycloak.
Access and refresh tokens stay in memory. Requests marked requireAuth refresh
the access token when necessary and attach its Bearer header. Public catalog
requests do not require a token. Protected 401 responses clear the frontend session.
Keycloak must be reachable from the visitor's browser.

The profile service expects these starter backend contracts:

- GET /customer/me returns { name: string, email: string, phone: string }.
- PATCH /customer/me accepts and returns the same shape.

Adapt them to your gateway/controllers. Customer identity must come from the
validated access token on the server. Backend endpoints for orders and profile
updates must enforce authentication/authorization; frontend route guards provide
navigation and UX control. Checkout does not submit an order or take payment.
Real Keycloak/provider and backend integration require testing against your own
configured environment; only the demo flow is exercised in this deliverable.

## State responsibilities

React Router owns navigation, page-loader data, URL search/category parameters,
pending navigation UI, route errors, and form actions.
Redux owns cart and wishlist state shared across pages.
React Hook Form owns transient contact inputs, validation, errors, and submission.
Local React state owns transient UI such as dialogs, menus, and notifications.

## Tailwind design tokens

Edit the @theme block in src/styles.css. Example utilities: bg-primary,
text-ink, border-line, rounded-control and rounded-panel.
Shared buttons, inputs, quantity controls, product cards, error pages and
the contact form use Tailwind utilities. Documentation layout and product
illustrations retain purpose-specific CSS.

## Reuse a component

```tsx
import { Button, ProductCard, Input } from './components';
import './styles.css';

<Button onClick={() => addToCart(product)}>Add to bag</Button>
<ProductCard
  product={product}
  onAdd={addToCart}
  saved={isSaved}
  onToggleSave={toggleWishlist}
/>
```

Components are pure and accept props. ConnectedProductCard is an optional Redux
adapter. Input forwards its DOM ref. Forms use typed useController adapters instead of register().

## Form components with useController

ContactForm and ProfilePage use these adapters from components/forms:

- ControlledInput: controlled string inputs.
- ControlledSelect: controlled string selections.
- ControlledRadioGroup: one useController per group, with a shared name and selected value.
- ControlledCheckbox: boolean checked state, not the string "on".

Contact and profile validation is defined in Zod schemas and connected with zodResolver.

The visual Input, Select, RadioGroup and Checkbox remain reusable without React
Hook Form. Each adapter calls useController unconditionally and forwards name, value
(or checked), onChange, onBlur and ref. Validation messages come from fieldState;
rules and resolver errors, action setError(), reset(), dirty/touched tracking,
and focusing the first invalid input continue to work.

```tsx
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ControlledInput } from "./components/forms/ControlledInput";
import { ControlledCheckbox } from "./components/forms/ControlledCheckbox";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name."),
  marketing: z.boolean(),
});
type Values = z.infer<typeof schema>;
const { control, handleSubmit } = useForm<Values>({
  resolver: zodResolver(schema),
  defaultValues: { name: "", marketing: false },
});

<form onSubmit={handleSubmit(save)}>
  <ControlledInput
    control={control}
    name="name"
    id="customer-name"
    label="Full name"
  />
  <ControlledCheckbox
    control={control}
    name="marketing"
    id="customer-marketing"
    label="Receive product updates"
  />
  <button type="submit">Save</button>
</form>;
```

Set defaultValues for every field, including false for checkboxes and a string
for radio/select fields. Use reset(data) when loading another record.
Do not spread register() onto a useController-managed component; useController already
registers it. Form adapters accept typed control/name/rules props; string and
boolean fields are constrained to their matching component types.

### Hook and visual components

The hook-based adapter follows the useController pattern without conditional
hook calls. control remains typed as Control<T> through UseControllerProps.
If it is omitted, the adapter requires a surrounding FormProvider; for fields
outside React Hook Form use the visual Input/Select/Checkbox/RadioGroup instead.

Optional onChange and onBlur callbacks run after the RHF handlers. They observe
the interaction without replacing the handlers that update form state.
Input also accepts decorative startIcon and endIcon nodes. IDs remain explicit,
and aria-describedby connects validation errors to their fields.
All existing field names, form rules, defaultValues and action submissions are preserved.

## Zod validation shared by forms and actions

- features/contact/contactSchema.ts: contactSchema and its inferred ContactValues type.
- features/profile/profileSchema.ts: profileSchema and its inferred ProfileValues type.
- validation/fields.ts: reusable name, email and phone rules.
- validation/toFieldErrors.ts: converts Zod issues to the flat field-error response used by actions.

Forms use resolver: zodResolver(schema). Their adapters remain based on
useController and display fieldState.error.message. Field-level rules remain
available for other usages, but are not duplicated in the contact/profile forms.
The same schemas are parsed independently in actions so a direct submission
cannot bypass form validation. Only successfully parsed profile data is saved.
Profile API responses are also checked with profileSchema before rendering.

Names, emails and phone values are trimmed. Schemas infer TypeScript types using
z.infer, eliminating separate manual interfaces for these form values.
The current form schemas preserve value types: strings remain strings and
checkbox preferences remain boolean.

FormData uses strings. contactSubmissionSchema reuses contactSchema and explicitly
decodes marketing='true'/'false', defaulting missing consent to false.
It does not use z.coerce.boolean(), which would interpret the nonempty string
'false' as true. Keep transport conversion separate from the browser form schema.

These Data Mode actions run in the browser. Zod does not replace authentication,
authorization, uniqueness checks or backend validation in your Java/Spring services.

## Routing and deployment

Each section has a direct URL: /colors, /buttons, /form-elements,
/product-cards, /search-filters, /cart-checkout and /developer-guide.
Catalog filtering is reflected in URL parameters, for example:
`/search-filters?category=Lifestyle&q=bottle`.
Back/Forward and page refresh preserve the selected URL state.

Deploy the Vite dist directory with an SPA fallback to index.html so deep links
work. A public/404.html is intentionally not included, to allow hosts with SPA
fallback support to serve the application's route error boundary.

Nginx example:

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

## API integration

Configure the API base URL and adapt the Axios getProducts() response to your catalog-service contract. The router Request's AbortSignal is already forwarded to Axios.
Replace contactAction() with a protected customer-service API request.
In Data Mode these loaders/actions execute in the browser; validation must
also be enforced by your backend.
Keycloak integration is configurable at the application boundary; protected backend endpoints
must validate access tokens and authorize the customer. Login and protected navigation are implemented; order creation and payments remain demonstration-only.

## Persistence and demonstration limits

Only cart product IDs, quantities and wishlist IDs are persisted in localStorage
under commerce-ui:shopping:v2. Corrupt or unavailable storage falls back safely.
Demo hydration restores products from the bundled demo catalog, not stored prices.
For a real catalog, replace demoProducts-based cart hydration with server-side
cart synchronization (or fetch the persisted product IDs) before checkout.
For production, server-side inventory, pricing and order totals are authoritative.

Contact details are validated only; they are not saved, logged or transmitted
to an API. Checkout displays a demo message and never takes payment.
Wishlist and cart are browser-local, not synchronized between devices.

## Accessibility

Visible focus rings, labeled fields, error descriptions, live feedback,
native radio/checkbox controls, reduced-motion support and a native modal cart
with focus containment and Escape dismissal.
Complete application flows still need keyboard, screen-reader and contrast QA.
