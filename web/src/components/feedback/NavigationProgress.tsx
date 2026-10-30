import { useNavigation } from "react-router";
export function NavigationProgress() {
  const navigation = useNavigation();
  if (navigation.state === "idle") return null;
  return (
    <div
      role="progressbar"
      aria-label="Loading page"
      className="fixed inset-x-0 top-0 z-50 h-1 motion-safe:animate-pulse bg-primary"
    />
  );
}
