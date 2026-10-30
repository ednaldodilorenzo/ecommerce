import { ShoppingBag, Info } from "lucide-react";
import { useLoaderData } from "react-router";
import type { CatalogLoaderData } from "../app/loaders";
import { Button } from "../components/ui/Button";
import { useAppSelector } from "../app/store";
import { useUi } from "../hooks/useUi";
export default function CartCheckoutPage() {
  const { products } = useLoaderData() as CatalogLoaderData;
  const { add, openCart } = useUi();
  const cart = useAppSelector((s) => s.cart.items);
  return (
    <div className="doc-card">
      <h2>Your shopping bag</h2>
      <p>
        Add a product to try the cart, quantity controls, and transparent order
        summary.
      </p>
      <Button onClick={() => add(products[0])}>
        Add demo product <ShoppingBag size={16} />
      </Button>{" "}
      <Button variant="secondary" onClick={() => openCart()}>
        Open bag ({cart.reduce((n, i) => n + i.qty, 0)})
      </Button>
      <div className="note">
        <Info size={18} />
        <p>
          Checkout is a UI pattern in this starter. Connect your order,
          inventory, payment, and customer services before accepting real
          orders.
        </p>
      </div>
    </div>
  );
}
