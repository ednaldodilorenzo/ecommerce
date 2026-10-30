import { useState } from "react";
import { useLoaderData, useNavigate } from "react-router";
import {
  ArrowUpRight,
  Code2,
  Copy,
  ShoppingBag,
  Check,
  Box,
  CreditCard,
} from "lucide-react";
import { useAppSelector } from "../../app/store";
import type { CatalogLoaderData } from "../../app/loaders";
import { useUi } from "../../hooks/useUi";
import { ConnectedProductCard as ProductCard } from "../../features/wishlist/ConnectedProductCard";
import { componentExample as code } from "../../data/componentExample";
export function StorefrontPreview() {
  const [tab, setTab] = useState("Preview");
  const { products } = useLoaderData() as CatalogLoaderData;
  const cart = useAppSelector((s) => s.cart.items);
  const { copy, add, openCart } = useUi();
  const navigate = useNavigate();
  return (
    <>
      <div className="showcase-bar">
        <span>
          <span className="live-dot" /> Interactive preview
        </span>
        <div>
          <button
            className={tab === "Preview" ? "active" : ""}
            onClick={() => setTab("Preview")}
          >
            Preview
          </button>
          <button
            className={tab === "Code" ? "active" : ""}
            onClick={() => setTab("Code")}
          >
            <Code2 size={14} /> Code
          </button>
        </div>
      </div>
      {tab === "Code" ? (
        <div className="code-panel">
          <button onClick={() => copy(code)}>
            <Copy size={15} /> Copy
          </button>
          <pre>{code}</pre>
          <p>
            Components are exported from src/components/index.ts. See Developer
            guide for setup.
          </p>
        </div>
      ) : (
        <div className="store-preview">
          <div className="store-header">
            <strong>
              goodthings<span>®</span>
            </strong>
            <nav>
              <button onClick={() => navigate("/search-filters")}>
                Shop all
              </button>
              <button
                onClick={() => navigate("/search-filters?category=Lifestyle")}
              >
                Collections
              </button>
            </nav>
            <button
              className="bag-link"
              onClick={() => openCart()}
              aria-label="Open shopping bag"
            >
              <ShoppingBag size={17} />
              <span>Bag ({cart.reduce((n, i) => n + i.qty, 0)})</span>
            </button>
          </div>
          <div className="collection-heading">
            <div>
              <span className="eyebrow">LESS, BUT BETTER</span>
              <h2>Everyday, elevated.</h2>
              <p>Thoughtfully made essentials. Designed to stay.</p>
            </div>
            <span className="collection-tag">
              The essentials collection <ArrowUpRight size={16} />
            </span>
          </div>
          <div className="product-grid">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} onAdd={add} />
            ))}
          </div>
          <div className="store-footer">
            <span>
              <Check size={14} /> Free shipping over $100
            </span>
            <span>
              <Box size={14} /> Easy 30-day returns
            </span>
            <span>
              <CreditCard size={14} /> Secure checkout
            </span>
          </div>
        </div>
      )}
    </>
  );
}
