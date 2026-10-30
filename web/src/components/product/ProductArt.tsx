import type { CSSProperties } from "react";
import type { Product } from "../../types";
export function ProductArt({
  kind,
  color,
}: {
  kind: Product["kind"];
  color: string;
}) {
  return (
    <div
      className={"product-art " + kind}
      style={{ "--product": color } as CSSProperties}
    >
      {kind === "headphones" ? (
        <div className="headband">
          <i />
          <b />
          <span />
        </div>
      ) : kind === "bottle" ? (
        <div className="bottle-body">
          <i />
          <span>FORM</span>
        </div>
      ) : (
        <div className="bag-body">
          <i />
          <b />
          <span>EVERYDAY</span>
        </div>
      )}
    </div>
  );
}
