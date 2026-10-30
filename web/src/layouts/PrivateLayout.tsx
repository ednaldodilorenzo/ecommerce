import { Navigate, Outlet, useLocation } from "react-router";
import { LockKeyhole } from "lucide-react";
import { useAuth } from "../features/auth/useAuth";
export function PrivateLayout() {
  const { user } = useAuth();
  const location = useLocation();
  if (!user)
    return (
      <Navigate
        replace
        to={
          "/login?redirectTo=" +
          encodeURIComponent(location.pathname + location.search)
        }
      />
    );
  return (
    <>
      <div className="mt-6 flex items-center gap-2 rounded-control border border-primary/15 bg-primary/5 px-4 py-3 text-xs text-primary">
        <LockKeyhole size={15} />
        Private area · Signed in as {user.name}
      </div>
      <Outlet />
    </>
  );
}
