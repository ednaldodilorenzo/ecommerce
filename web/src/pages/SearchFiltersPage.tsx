import { Search } from "lucide-react";
import { useLoaderData, useSearchParams } from "react-router";
import { Button } from "../components/ui/Button";
import { ConnectedProductCard as ProductCard } from "../features/wishlist/ConnectedProductCard";
import { useUi } from "../hooks/useUi";
import type { CatalogLoaderData } from "../app/loaders";
export default function SearchFiltersPage() {
  const { products } = useLoaderData() as CatalogLoaderData;
  const { add } = useUi();
  const [params, setParams] = useSearchParams();
  const query = params.get("q") || "";
  const filter = params.get("category") || "All products";
  const setQuery = (value: string) =>
    setParams(
      (prev) => {
        if (value) prev.set("q", value);
        else prev.delete("q");
        return prev;
      },
      { replace: true },
    );
  const setFilter = (value: string) =>
    setParams((prev) => {
      if (value === "All products") prev.delete("category");
      else prev.set("category", value);
      return prev;
    });
  const filtered = products.filter(
    (p) =>
      (filter === "All products" || p.category === filter.toUpperCase()) &&
      p.name.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <div className="doc-card">
      <div className="filter-search">
        <Search size={18} />
        <input
          aria-label="Search products"
          placeholder="Search essentials..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="filter-tabs">
        {["All products", "Audio", "Lifestyle", "Accessories"].map((f) => (
          <button
            className={filter === f ? "chosen" : ""}
            onClick={() => setFilter(f)}
            key={f}
          >
            {f}
          </button>
        ))}
      </div>
      <p className="muted">
        {filtered.length} {filtered.length === 1 ? "product" : "products"}
      </p>
      <div className="product-grid">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} onAdd={add} />
        ))}
      </div>
      {!filtered.length && (
        <div className="empty-cart">
          <Search />
          <h3>No products found</h3>
          <Button
            variant="secondary"
            onClick={() => {
              setParams({});
            }}
          >
            Clear filters
          </Button>
        </div>
      )}
    </div>
  );
}
