import { useState, useEffect, lazy, Suspense } from "react";
import Boot from "./components/Boot";

// Lazy load EVERYTHING heavy - even providers
const MainApp = lazy(() => import("./MainApp"));

/**
 * First-Paint Safe Boot Pattern
 * 1. Render Boot instantly (no heavy imports)
 * 2. After first paint + delay, load MainApp
 * 3. Ensures mobile browsers don't kill the page
 */
export default function App() {
  const [isBooted, setIsBooted] = useState(false);

  useEffect(() => {
    // Use requestAnimationFrame to ensure first paint happened
    requestAnimationFrame(() => {
      // Then delay loading heavy content
      const timer = setTimeout(() => {
        setIsBooted(true);
      }, 1000); // 1 second delay after first paint

      return () => clearTimeout(timer);
    });
  }, []);

  // Show Boot screen until ready
  if (!isBooted) {
    return <Boot />;
  }

  // Load full app after boot
  return (
    <Suspense fallback={<Boot />}>
      <MainApp />
    </Suspense>
  );
}
