import { UiProvider } from "./context/UiProvider";
import { DesignSystemLayout } from "./layouts/DesignSystemLayout";
export default function App() {
  return (
    <UiProvider>
      <DesignSystemLayout />
    </UiProvider>
  );
}
