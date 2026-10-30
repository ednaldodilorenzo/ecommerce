import { Heart, Star, Plus } from "lucide-react";
import type { Product } from "../../types";
import { ProductArt } from "./ProductArt";
export function ProductCard({
  product,
  onAdd,
  saved = false,
  onToggleSave,
}: {
  product: Product;
  onAdd: (p: Product) => void;
  saved?: boolean;
  onToggleSave?: () => void;
}) {
  const backgrounds = {
    headphones: "bg-[#f0f1eb]",
    bottle: "bg-[#f3f0e9]",
    bag: "bg-[#edece6]",
  };
  return (
    <article className="product-card min-w-0">
      <div
        className={
          "relative h-48 overflow-hidden rounded-card sm:h-52 " +
          backgrounds[product.kind]
        }
      >
        <ProductArt kind={product.kind} color={product.color} />
        {product.badge && (
          <span className="absolute top-3 left-3 rounded border border-line bg-white/90 px-2 py-1 text-[9px] text-primary">
            {product.badge}
          </span>
        )}
        <button
          type="button"
          className={
            "absolute top-2 right-2 grid size-11 place-items-center rounded-full bg-white/80 transition-colors hover:bg-white " +
            (saved ? "text-primary" : "text-muted")
          }
          aria-label={
            (saved ? "Remove from wishlist: " : "Add to wishlist: ") +
            product.name
          }
          aria-pressed={saved}
          onClick={onToggleSave}
        >
          <Heart size={17} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="py-3">
        <div className="flex items-center justify-between gap-2 text-[9px] tracking-wide text-muted">
          <span>{product.category}</span>
          <span className="flex items-center gap-1 text-primary">
            <Star size={11} fill="currentColor" />
            4.8 <span className="hidden text-muted sm:inline">(128)</span>
          </span>
        </div>
        <h3 className="mt-2 text-xs leading-relaxed font-medium">
          {product.name}
        </h3>
        <div className="mt-2 flex items-center gap-2 text-xs tabular-nums">
          <strong className="font-semibold">${product.price.toFixed(2)}</strong>
          {product.originalPrice && (
            <del className="text-[10px] text-muted">
              ${product.originalPrice.toFixed(2)}
            </del>
          )}
          <button
            type="button"
            className="ml-auto grid size-11 place-items-center rounded-control border border-line text-primary hover:bg-primary/5"
            aria-label={"Add " + product.name + " to bag"}
            onClick={() => onAdd(product)}
          >
            <Plus size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
