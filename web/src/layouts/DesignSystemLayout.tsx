import { AccessBadge } from "../components/layout/AccessBadge";
import { useEffect, useState } from "react";
import {
  Outlet,
  ScrollRestoration,
  useLocation,
  useMatches,
} from "react-router";
import type { PageHandle } from "../app/navigation";
import { Sidebar } from "../components/layout/Sidebar";
import { Topbar } from "../components/layout/Topbar";
import { PageHeader } from "../components/layout/PageHeader";
import { PageFooter } from "../components/layout/PageFooter";
import { NavigationProgress } from "../components/feedback/NavigationProgress";
import { Toast } from "../components/feedback/Toast";
import { CartDrawer } from "../features/cart/CartDrawer";
import { useUi } from "../hooks/useUi";
export function DesignSystemLayout() {
  const matches = useMatches();
  const active = [...matches]
    .reverse()
    .find((match) => (match.handle as PageHandle | undefined)?.title);
  const privatePage = matches.some(
    (match) => (match.handle as PageHandle | undefined)?.access === "private",
  );
  const page = (active?.handle as PageHandle | undefined)?.title ?? "Overview";
  const { pathname } = useLocation();
  const [menu, setMenu] = useState(false);
  const { toast } = useUi();
  useEffect(() => {
    document.title = page + " · Commerce UI";
    setMenu(false);
  }, [page, pathname]);
  return (
    <div className="app">
      <ScrollRestoration />
      <NavigationProgress />
      <Sidebar menu={menu} onNavigate={() => setMenu(false)} />
      <div className="main-shell">
        <Topbar page={page} onToggleMenu={() => setMenu((open) => !open)} />
        <main>
          <AccessBadge privatePage={privatePage} />
          <PageHeader page={page} />
          <Outlet />
          <PageFooter />
        </main>
      </div>
      <Toast message={toast} />
      <CartDrawer />
    </div>
  );
}
