import { ArrowRight, ShoppingBag, Info } from "lucide-react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/Button";
import { useUi } from "../hooks/useUi";
import { getPagePath } from "../app/navigation";
export default function ButtonsPage() {
  const { notify } = useUi();
  const navigate = useNavigate();
  const go = (page: string) => navigate(getPagePath(page));
  return (
    <div className="doc-card">
      <h2>Action hierarchy</h2>
      <div className="button-row">
        <Button onClick={() => notify("Primary action completed")}>
          Add to bag <ShoppingBag size={16} />
        </Button>
        <Button variant="secondary" onClick={() => notify("Saved for later")}>
          Save for later
        </Button>
        <Button variant="ghost" onClick={() => go("Overview")}>
          Continue shopping <ArrowRight size={15} />
        </Button>
        <Button
          variant="danger"
          onClick={() => notify("Example remove action completed")}
        >
          Remove
        </Button>
      </div>
      <h2>Interaction states</h2>
      <div className="button-row">
        <Button disabled>Unavailable</Button>
        <Button loading>Adding to bag</Button>
      </div>
      <div className="note">
        <Info size={18} />
        <p>
          Use one primary action per decision. Loading buttons prevent duplicate
          submissions. Focus any control with the Tab key to inspect the focus
          ring.
        </p>
      </div>
      <pre>
        {'<Button variant="primary" onClick={handleAdd}>Add to bag</Button>'}
      </pre>
    </div>
  );
}
