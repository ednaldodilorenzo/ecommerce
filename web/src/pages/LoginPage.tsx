import { useState } from "react";
import { Link, useLoaderData, useNavigate } from "react-router";
import { ArrowRight, LockKeyhole, ShoppingBag } from "lucide-react";
import { Button } from "../components/ui/Button";
import { env } from "../config/env";
import { signIn, signup } from "../features/auth/authSession";
export default function LoginPage() {
  const { redirectTo } = useLoaderData() as { redirectTo: string };
  const navigate = useNavigate();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  return (
    <section className="mt-7 max-w-xl rounded-panel border border-line bg-white p-7">
      <LockKeyhole size={28} className="text-primary" />
      <h2 className="mt-4 text-2xl font-semibold">Welcome back</h2>
      <p className="my-4 text-sm leading-relaxed text-muted">
        Browse freely. Sign in to complete your purchase or manage your profile.
        Your shopping bag stays with you.
      </p>
      {env.authMode === "demo" ? (
        <div className="my-5 rounded-control bg-surface p-4 text-xs leading-relaxed text-muted">
          <strong>Demonstration account</strong>
          <p className="mt-2">
            Test this flow as Alex Morgan. No password or real account is
            required. This login simulates authentication for the UI preview.
          </p>
        </div>
      ) : (
        <p className="my-5 text-sm text-muted">
          Continue securely using your Keycloak account.
        </p>
      )}
      <Button
        loading={pending}
        onClick={async () => {
          setPending(true);
          setError("");
          try {
            await signIn(redirectTo);
            if (env.authMode === "demo")
              navigate(redirectTo, { replace: true });
          } catch {
            setError("Could not sign in. Please try again.");
            setPending(false);
          }
        }}
      >
        {env.authMode === "demo"
          ? "Sign in to demo account"
          : "Sign in with Keycloak"}
        <ArrowRight size={16} />
      </Button>
      {error && (
        <p role="alert" className="mt-4 text-xs text-error">
          {error}
        </p>
      )}
      <Link
        to="/search-filters"
        className="mt-6 flex items-center gap-2 text-xs text-primary"
      >
        <ShoppingBag size={15} />
        Continue browsing without signing in
      </Link>
      <Link
        onClick={() => {
          signup().catch(() => {
            setError("Could not sign up. Please try again.");
            setPending(false);
          });
        }}
        to={env.authMode === "demo" ? "#" : "/register"}
        className="mt-4 flex items-center gap-2 text-xs text-primary"
      >
        Ainda não tem uma conta? Cadastre-se
      </Link>
    </section>
  );
}
