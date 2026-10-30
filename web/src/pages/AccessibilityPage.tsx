import { CheckCircle2 } from "lucide-react";
export default function AccessibilityPage() {
  return (
    <div className="doc-card">
      <h2>Accessible by default, verified in context</h2>
      {[
        "Use semantic buttons, form labels, and meaningful image descriptions.",
        "Keep keyboard focus visible. Dialogs must restore focus when closed.",
        "Use at least 44px targets for primary controls.",
        "Do not communicate status through color alone.",
        "Use a minimum contrast ratio of 4.5:1 for normal text.",
        "Announce cart updates and feedback with live regions.",
        "Respect reduced-motion preferences.",
        "Before release, test keyboard navigation, screen readers, zoom, and contrast in complete flows.",
      ].map((t) => (
        <p className="check-line" key={t}>
          <CheckCircle2 size={18} />
          {t}
        </p>
      ))}
    </div>
  );
}
