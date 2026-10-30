import { Copy } from "lucide-react";
import { Button } from "../components/ui/Button";
import { useUi } from "../hooks/useUi";
import { componentExample as code } from "../data/componentExample";
export default function DeveloperGuidePage() {
  const { copy } = useUi();
  return (
    <div className="doc-card">
      <span className="outline-pill">REACT + TYPESCRIPT</span>
      <h2>One set of components. Every storefront screen.</h2>
      <p>
        React Router 8.5.1 Data Mode, Tailwind CSS 4.3.3, React Hook Form
        7.91.0, and Redux Toolkit 2.13.0. Use the browser Back and Forward
        buttons, refresh a deep link, or change pages with items in your bag.
      </p>
      <pre>
        {
          "src/\n  app/            # Data router, store, typed hooks\n  features/       # Cart, wishlist, contact form\n  services/       # Catalog API boundary\n  components/     # One reusable component per TSX file\n  styles.css      # Tailwind theme and product illustrations\n  pages/          # One page per TSX file\n  layouts/        # Shared shell with Outlet\n  App.tsx         # UI provider and shared layout\n  main.tsx        # Redux and router providers\n\nnpm install\nnpm run dev\nnpm run build"
        }
      </pre>
      <h2>Use a component</h2>
      <pre>{code}</pre>
      <Button variant="secondary" onClick={() => copy(code)}>
        <Copy size={15} /> Copy example
      </Button>
      <h2>Lazy pages and Axios</h2>
      <p>
        Pages load on demand through React Router route.lazy. The catalog
        service uses a shared Axios client with timeout, cancellation, and
        normalized errors.
      </p>
      <pre>{`{
  path: '/colors',
  lazy: async () => ({
    Component: (await import('../pages/ColorsPage')).default,
  }),
}

// .env.local — switch from demo data to your backend
VITE_USE_DEMO_API=false
VITE_API_BASE_URL=http://localhost:8080/api`}</pre>
      <p>
        Demo mode performs an HTTP GET for the bundled catalog JSON. Backend
        mode requests /catalog/products relative to the API base URL; adapt this
        contract to your controllers. Contact form submission remains
        validation-only.
      </p>
      <h2>Forms with useController</h2>
      <p>
        Use the typed adapters in components/forms to connect reusable fields to
        React Hook Form. Contact and profile forms use useController for values,
        blur events, refs, and validation errors. Zod schemas provide the shared
        validation rules.
      </p>
      <pre>{`const schema = z.object({
  name: z.string().trim().min(2, 'Enter your name.'),
  marketing: z.boolean(),
});
type Values = z.infer<typeof schema>;

const { control, handleSubmit } = useForm<Values>({
  resolver: zodResolver(schema),
  defaultValues: { name: '', marketing: false },
});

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
/>`}</pre>
      <p>
        ControlledSelect and ControlledRadioGroup follow the same pattern.
        Provide defaultValues and use reset(data) for a new record. Do not
        combine register() with these useController adapters.
      </p>
      <h2>Zod schemas and zodResolver</h2>
      <p>
        Contact and profile forms share schemas with their route actions. Types
        are inferred with z.infer; validation errors are passed to the existing
        useController fields. Normalized profile values are saved only after
        successful parsing.
      </p>
      <pre>{`features/contact/contactSchema.ts
features/profile/profileSchema.ts
validation/fields.ts
validation/toFieldErrors.ts

// React Hook Form
resolver: zodResolver(profileSchema)

// Independent action validation
const result = profileSchema.safeParse(submittedValues);`}</pre>
      <p>
        FormData checkbox values are explicitly decoded: the string "false"
        stays false. Backend validation and authorization remain necessary.
      </p>
      <h2>Public and private routes</h2>
      <p>
        Catalog and search are public. Checkout and profile require a session. A
        guest attempting to enter either private page is sent to login and
        returned to the original destination after signing in.
      </p>
      <pre>{`app/routes/publicRoutes.ts   # Catalog, examples, login
app/routes/privateRoutes.ts  # Checkout, profile
layouts/PublicLayout.tsx
layouts/PrivateLayout.tsx
features/auth/guards.ts      # Checks loaders AND actions

# .env.local: real identity provider
VITE_AUTH_MODE=keycloak
VITE_KEYCLOAK_URL=http://localhost:8380
VITE_KEYCLOAK_REALM=ecommerce
VITE_KEYCLOAK_CLIENT_ID=shop-web`}</pre>
      <p>
        The preview uses a clearly labeled demo login. The Keycloak adapter is
        configurable; your backend must validate access tokens and authorize
        order and profile operations.
      </p>
      <h2>Connect your services</h2>
      <p>
        Keep API access in a separate service layer. Pass catalog data and cart
        callbacks into the UI components. Integrate Keycloak login through your
        application authentication layer; let protected API endpoints enforce
        authorization.
      </p>
      <p>
        Cart and wishlist use Redux Toolkit and persist in this browser. Contact
        details are validated as a demo and are never stored. Checkout does not
        create orders or process payments.
      </p>
    </div>
  );
}
