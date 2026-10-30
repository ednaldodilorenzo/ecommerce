import { useNavigate } from "react-router";
import { useAuth } from "../auth/useAuth";
import { ArrowRight } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { useAppSelector, selectCartSubtotal } from "../../app/store";
import { useUi } from "../../hooks/useUi";
export function CartSummary() {
  const subtotal = useAppSelector(selectCartSubtotal);
  const { closeCart } = useUi();
  const navigate = useNavigate();
  const { user } = useAuth();
  return (
    <div className="cart-summary">
      <div>
        <span>Subtotal</span>
        <strong>${subtotal.toFixed(2)}</strong>
      </div>
      <div>
        <span>Shipping</span>
        <span>{subtotal >= 100 ? "Free" : "Calculated at checkout"}</span>
      </div>
      <p>Taxes and delivery estimates appear before payment.</p>
      <Button
        onClick={() => {
          closeCart();
          navigate("/checkout");
        }}
      >
        {user ? "Continue to checkout" : "Sign in to checkout"}{" "}
        <ArrowRight size={16} />
      </Button>
      <small>UI demonstration · no payment will be taken</small>
    </div>
  );
}
