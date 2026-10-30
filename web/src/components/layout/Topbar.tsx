import { AccountMenu } from "../../features/auth/AccountMenu";
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { Menu, ChevronRight, Search, ArrowRight } from "lucide-react";
import { navigationGroups as groups, getPagePath } from "../../app/navigation";
import { useUi } from "../../hooks/useUi";
export function Topbar({
  page,
  onToggleMenu,
}: {
  page: string;
  onToggleMenu: () => void;
}) {
  const [docQuery, setDocQuery] = useState("");
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { notify } = useUi();
  const go = (page: string) => {
    navigate(getPagePath(page));
    setDocQuery("");
  };
  useEffect(() => setDocQuery(""), [pathname]);
  return (
    <header className="topbar">
      <button
        className="mobile-menu"
        onClick={onToggleMenu}
        aria-label="Toggle navigation"
      >
        <Menu size={20} />
      </button>
      <div className="breadcrumb">
        Design system <ChevronRight size={14} />
        <strong>{page}</strong>
      </div>
      <div className="top-actions">
        <AccountMenu />
        <label className="global-search">
          <Search size={15} />
          <input
            aria-label="Search documentation"
            placeholder="Search documentation..."
            value={docQuery}
            onChange={(e) => setDocQuery(e.target.value)}
          />
          <kbd>⌕</kbd>
        </label>
        <button
          className="version"
          onClick={() =>
            notify(
              "Commerce UI v2.0 · Tailwind, Data Router, Hook Form & Redux",
            )
          }
        >
          v2.0.0 <span className="status-dot" />
        </button>
      </div>
      {docQuery && (
        <div className="search-results">
          {groups
            .flatMap((g) => g.items)
            .filter((n) => n.toLowerCase().includes(docQuery.toLowerCase()))
            .map((n) => (
              <button key={n} onClick={() => go(n)}>
                {n}
                <ArrowRight size={15} />
              </button>
            ))}
          {!groups
            .flatMap((g) => g.items)
            .some((n) => n.toLowerCase().includes(docQuery.toLowerCase())) && (
            <p>No matching documentation.</p>
          )}
        </div>
      )}
    </header>
  );
}
