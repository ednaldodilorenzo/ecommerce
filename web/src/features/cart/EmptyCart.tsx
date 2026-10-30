import { ShoppingBag } from "lucide-react";
export function EmptyCart() {
  return (
    <div className="flex flex-col items-center gap-4 px-4 py-12 text-muted">
      <ShoppingBag size={30} />
      <h3 className="text-lg font-medium text-ink">Your bag is waiting</h3>
      <p className="text-xs">A few good finds belong here.</p>
    </div>
  );
}
