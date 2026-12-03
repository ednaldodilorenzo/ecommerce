import { useNavigate, Link, useLocation } from "react-router";
import { LogIn, LogOut, UserRound } from "lucide-react";
import { useState } from "react";
import { useAuth } from "./useAuth";
import { signOut } from "./authSession";
export function AccountMenu() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [pending, setPending] = useState(false);
  if (!user)
    return (
      <Link
        to={
          "/login?redirectTo=" +
          encodeURIComponent(
            location.pathname === "/login"
              ? "/search-filters"
              : location.pathname + location.search,
          )
        }
        className="flex min-h-11 items-center gap-2 rounded-control border border-line px-3 text-xs text-primary"
      >
        <LogIn size={15} />
        Entre ou Cadastre-se
      </Link>
    );
  return (
    <div className="flex items-center gap-2">
      <Link
        to="/profile"
        aria-label="My profile"
        className="flex min-h-11 items-center gap-2 rounded-control border border-line px-3 text-xs text-primary"
      >
        <UserRound size={16} />
        <span className="hidden sm:inline">My profile</span>
      </Link>
      <button
        disabled={pending}
        className="grid size-11 place-items-center rounded-control text-muted hover:bg-surface"
        aria-label="Sign out"
        onClick={async () => {
          setPending(true);
          try {
            await signOut();
            navigate("/search-filters", { replace: true });
          } finally {
            setPending(false);
          }
        }}
      >
        <LogOut size={16} />
      </button>
    </div>
  );
}
