import { Link, useLoaderData } from "react-router";
import { LockKeyhole, ShoppingBag } from "lucide-react";
import { useAppSelector, selectCartSubtotal } from "../app/store";
import type { AuthUser } from "../features/auth/types";
export default function CheckoutPage() {
  const { user } = useLoaderData() as { user: AuthUser };
  const cart = useAppSelector((s) => s.cart.items);
  const subtotal = useAppSelector(selectCartSubtotal);
  return (
    <section className="mt-7 rounded-panel border border-line bg-white p-7">
      <h2 className="text-xl font-semibold">Review your shopping bag</h2>
      <p className="mt-3 text-sm text-muted">
        Shopping as {user.name}.{" "}
        <Link className="text-primary underline" to="/profile">
          Update your profile
        </Link>
      </p>
      {cart.length ? (
        <>
          <ul className="my-6 divide-y divide-line">
            {cart.map((item) => (
              <li
                className="flex items-center justify-between gap-4 py-4 text-sm"
                key={item.product.id}
              >
                <span>
                  {item.product.name}
                  <span className="ml-2 text-muted">× {item.qty}</span>
                </span>
                <strong>${(item.product.price * item.qty).toFixed(2)}</strong>
              </li>
            ))}
          </ul>
          <div className="flex justify-between border-t border-line pt-5 text-base">
            <span>Subtotal</span>
            <strong>${subtotal.toFixed(2)}</strong>
          </div>
          <p className="mt-3 text-xs text-muted">
            Shipping and taxes must be confirmed by your order service before
            payment.
          </p>
          <div className="mt-7 flex gap-3 rounded-control bg-surface p-5 text-sm leading-relaxed text-muted">
            <LockKeyhole className="shrink-0" size={18} />
            You are signed in. This starter demonstrates protected checkout;
            payment and order creation are not connected.
          </div>
        </>
      ) : (
        <div className="my-8 flex flex-col items-center gap-4 text-muted">
          <ShoppingBag size={30} />
          <p>Your shopping bag is empty.</p>
        </div>
      )}
      <Link
        to="/search-filters"
        className="mt-6 inline-block text-xs text-primary underline"
      >
        Continue shopping
      </Link>
    </section>
  );
}
