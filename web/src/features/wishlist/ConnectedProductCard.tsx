import { ProductCard } from "../../components/product/ProductCard";
import { useAppDispatch, useAppSelector } from "../../app/store";
import { wishlistActions } from "./wishlistSlice";
import type { Product } from "../../types";
export function ConnectedProductCard({
  product,
  onAdd,
}: {
  product: Product;
  onAdd: (p: Product) => void;
}) {
  const dispatch = useAppDispatch();
  const saved = useAppSelector((state) =>
    state.wishlist.ids.includes(product.id),
  );
  return (
    <ProductCard
      product={product}
      onAdd={onAdd}
      saved={saved}
      onToggleSave={() => dispatch(wishlistActions.toggle(product.id))}
    />
  );
}
