import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Box,
  Accessibility,
  LayoutGrid,
} from "lucide-react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/Button";
import { StorefrontPreview } from "../components/storefront/StorefrontPreview";
import { getPagePath } from "../app/navigation";
export default function OverviewPage() {
  const navigate = useNavigate();
  const go = (page: string) => navigate(getPagePath(page));
  return (
    <>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Button onClick={() => go("Buttons")}>
          Explore components <ArrowRight size={16} />
        </Button>
        <Button variant="secondary" onClick={() => go("Developer guide")}>
          <Code2 size={16} /> Developer guide
        </Button>
        <span className="ready">
          <span className="status-dot" /> Ready to build
        </span>
      </div>
      <div className="feature-strip">
        <span className="font-medium text-primary">
          <Code2 size={16} /> Tailwind + Data Router
        </span>
        <span>
          <Box size={16} /> Reusable components
        </span>
        <span>
          <Accessibility size={17} /> Accessibility-minded
        </span>
        <span>
          <Code2 size={16} /> Fully typed
        </span>
        <span>
          <LayoutGrid size={16} /> Responsive by design
        </span>
      </div>
      <div className="section-heading">
        <div>
          <h2>A little system. A lot of possibilities.</h2>
          <p>Your foundations and components, working together.</p>
        </div>
        <span className="outline-pill">LIVE COMPONENTS</span>
      </div>
      <section className="showcase">
        <StorefrontPreview />
      </section>
      <div className="section-heading foundation-title">
        <div>
          <h2>Start with the essentials</h2>
          <p>A shared language for every screen.</p>
        </div>
        <button className="text-link" onClick={() => go("Colors")}>
          View foundations <ArrowRight size={15} />
        </button>
      </div>
      <div className="foundation-grid">
        <button onClick={() => go("Colors")}>
          <div className="mini-palette">
            {["#176448", "#DCEAE2", "#19251F", "#DFE2DC", "#F6F7F4"].map(
              (c) => (
                <i key={c} style={{ background: c }} />
              ),
            )}
          </div>
          <h3>
            Color with purpose <ArrowUpRight size={15} />
          </h3>
          <p>A calm palette with a confident point of view.</p>
        </button>
        <button onClick={() => go("Typography")}>
          <div className="type-demo">
            Aa <span>Good things, clearly said.</span>
          </div>
          <h3>
            Type that feels right <ArrowUpRight size={15} />
          </h3>
          <p>A readable scale for every part of the journey.</p>
        </button>
        <button onClick={() => go("Spacing & radius")}>
          <div className="spacing-demo">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <h3>
            Room to breathe <ArrowUpRight size={15} />
          </h3>
          <p>Consistent spacing. Comfortable interactions.</p>
        </button>
      </div>
    </>
  );
}
