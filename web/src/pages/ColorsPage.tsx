import { Copy, Info } from "lucide-react";
import { colors } from "../data/colors";
import { useUi } from "../hooks/useUi";
export default function ColorsPage() {
  const { copy } = useUi();
  return (
    <>
      <div className="color-grid">
        {colors.map(([role, name, hex, desc]) => (
          <button className="color-card" key={role} onClick={() => copy(hex)}>
            <div style={{ background: hex }} />
            <section>
              <small>{role}</small>
              <h3>
                {name}
                <Copy size={14} />
              </h3>
              <code>{hex}</code>
              <p>{desc}</p>
            </section>
          </button>
        ))}
      </div>
      <div className="note">
        <Info size={19} />
        <p>
          Use white text on Forest green for primary buttons. Pair Ink text with
          Warm white surfaces. Always combine status colors with an icon or a
          text label.
        </p>
      </div>
    </>
  );
}
