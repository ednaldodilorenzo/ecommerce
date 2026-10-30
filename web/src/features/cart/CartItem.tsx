import { ProductArt } from "../../components/product/ProductArt";
import { QuantityStepper } from "../../components/ui/QuantityStepper";
import { useAppDispatch } from "../../app/store";
import { cartActions, type CartItem as CartItemData } from "./cartSlice";
export function CartItem({ item }: { item: CartItemData }) {
  const dispatch = useAppDispatch();
  return (
    <div className="cart-item">
      <ProductArt kind={item.product.kind} color={item.product.color} />
      <div>
        <h3>{item.product.name}</h3>
        <p>${(item.product.price * item.qty).toFixed(2)}</p>
        <QuantityStepper
          value={item.qty}
          max={99}
          onChange={(qty) =>
            dispatch(cartActions.setQuantity({ id: item.product.id, qty }))
          }
        />
        <button
          className="remove"
          onClick={() => dispatch(cartActions.remove(item.product.id))}
        >
          Remove
        </button>
      </div>
    </div>
  );
}
