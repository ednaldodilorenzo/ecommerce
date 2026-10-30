import {
  Box,
  UserRound,
  ShoppingCart,
  Layers,
  Palette,
  Type,
  MousePointer2,
  TextCursorInput,
  LayoutGrid,
  SlidersHorizontal,
  PanelRight,
  Bell,
  Accessibility,
  Code2,
} from "lucide-react";
import type { ElementType } from "react";
import { NavLink, useNavigate } from "react-router";
import { navigationGroups as groups, getPagePath } from "../../app/navigation";
const icons: Record<string, ElementType> = {
  Checkout: ShoppingCart,
  Profile: UserRound,
  Overview: Layers,
  "Design principles": Box,
  Colors: Palette,
  Typography: Type,
  "Spacing & radius": LayoutGrid,
  Buttons: MousePointer2,
  "Form elements": TextCursorInput,
  "Product cards": LayoutGrid,
  "Search & filters": SlidersHorizontal,
  "Cart & checkout": PanelRight,
  "Feedback & states": Bell,
  Accessibility,
  "Developer guide": Code2,
};
export function Sidebar({
  menu,
  onNavigate,
}: {
  menu: boolean;
  onNavigate: () => void;
}) {
  const navigate = useNavigate();
  const go = (page: string) => {
    navigate(getPagePath(page));
    onNavigate();
  };
  return (
    <aside className={menu ? "sidebar open" : "sidebar"}>
      <a
        className="brand"
        href="#"
        onClick={(e) => {
          e.preventDefault();
          go("Overview");
        }}
      >
        <span className="brand-icon">
          <Box size={22} />
        </span>
        commerce<span className="brand-ui">ui</span>
      </a>
      <div className="system-label">
        DESIGN SYSTEM <span>v2.0</span>
      </div>
      <div className="side-nav">
        {groups.map((g) => (
          <div className="nav-group" key={g.title}>
            <h4>{g.title}</h4>
            {g.items.map((n) => {
              const Icon = icons[n];
              return (
                <NavLink
                  key={n}
                  to={getPagePath(n)}
                  end
                  className={({ isActive }) => (isActive ? "selected" : "")}
                >
                  <Icon size={16} />
                  {n}
                  {n === "Overview" && <span className="nav-small-dot" />}
                </NavLink>
              );
            })}
          </div>
        ))}
      </div>
      <div className="sidebar-bottom">
        <span className="react-icon">⚛</span>
        <div>
          <strong>Built for your stack</strong>
          <small>React + TypeScript</small>
        </div>
        <span className="status-dot" />
      </div>
    </aside>
  );
}
