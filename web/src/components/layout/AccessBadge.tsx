import { Globe2, LockKeyhole } from "lucide-react";
export function AccessBadge({ privatePage }: { privatePage: boolean }) {
  const Icon = privatePage ? LockKeyhole : Globe2;
  return (
    <div className="mb-4 flex items-center gap-2 text-[10px] font-medium uppercase tracking-wider text-primary">
      <Icon size={13} />
      {privatePage
        ? "Private page · sign-in required"
        : "Public page · browse without signing in"}
    </div>
  );
}
