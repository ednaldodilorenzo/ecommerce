import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { useAppSelector } from "../../app/store";
import { useUi } from "../../hooks/useUi";
import { CartItem } from "./CartItem";
import { CartSummary } from "./CartSummary";
import { EmptyCart } from "./EmptyCart";
export function CartDrawer() {
  const { drawer, closeCart } = useUi();
  const cart = useAppSelector((state) => state.cart.items);
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!drawer || !ref.current) return;
    const dialog = ref.current;
    const previous = document.activeElement as HTMLElement | null;
    dialog.showModal();
    return () => {
      dialog.close();
      previous?.focus();
    };
  }, [drawer]);
  if (!drawer) return null;
  return (
    <div className="drawer-backdrop" onClick={closeCart}>
      <dialog
        ref={ref}
        aria-label="Shopping bag"
        className="cart-drawer"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeCart();
          e.stopPropagation();
        }}
        onCancel={(e) => {
          e.preventDefault();
          closeCart();
        }}
      >
        <div className="drawer-heading">
          <h2>Your bag</h2>
          <button autoFocus aria-label="Close shopping bag" onClick={closeCart}>
            <X size={22} />
          </button>
        </div>
        {cart.length ? (
          cart.map((item) => <CartItem key={item.product.id} item={item} />)
        ) : (
          <EmptyCart />
        )}
        {!!cart.length && <CartSummary />}
      </dialog>
    </div>
  );
}
