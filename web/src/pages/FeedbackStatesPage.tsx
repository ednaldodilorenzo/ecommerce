import { CheckCircle2, AlertCircle, Info } from "lucide-react";
import { Button } from "../components/ui/Button";
import { EmptyCart } from "../features/cart/EmptyCart";
import { useUi } from "../hooks/useUi";
export default function FeedbackStatesPage() {
  const { notify } = useUi();
  return (
    <div className="doc-card">
      <div className="alert success">
        <CheckCircle2 /> Your order has been confirmed.
      </div>
      <div className="alert warning">
        <AlertCircle /> Only 2 left in stock. Availability updates at checkout.
      </div>
      <div className="alert danger">
        <AlertCircle /> Payment could not be completed. Try another method.
      </div>
      <div className="alert information">
        <Info /> Shipping is calculated after you enter your address.
      </div>
      <Button onClick={() => notify("Your changes have been saved")}>
        Show toast
      </Button>
      <h2>Empty state</h2>
      <EmptyCart />
    </div>
  );
}
