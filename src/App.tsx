import { lazy, Suspense, useState, useEffect, startTransition } from "react";
import Boot from "./components/Boot";

// Lazy load EVERYTHING heavy - but start loading immediately
const MainApp = lazy(() => import("./MainApp"));

/**
 * Mobile-First Safe Boot Pattern
 * 
 * Phase 1: Show Boot Screen immediately (CSS-only, zero JS)
 * Phase 2: React hydrates, Boot component renders (still lightweight)
 * Phase 3: After idle, start loading MainApp
 * Phase 4: MainApp replaces Boot when ready
 * 
 * This prevents white screen on weak mobile devices by ensuring
 * something visible appears before heavy JS executes.
 */
export default function App() {
  const [shouldLoadApp, setShouldLoadApp] = useState(false);

  useEffect(() => {
    // Use requestIdleCallback on supported browsers, setTimeout fallback
    const loadApp = () => {
      startTransition(() => {
        setShouldLoadApp(true);
      });
    };

    // Check if device is likely low-powered (mobile)
    const isMobile = window.innerWidth < 768 || 
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

    if (isMobile) {
      // On mobile: Delay loading to ensure boot screen renders first
      // Use requestIdleCallback if available for optimal timing
      if ('requestIdleCallback' in window) {
        (window as Window & { requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => void })
          .requestIdleCallback(loadApp, { timeout: 500 });
      } else {
        // Fallback: small delay to let boot screen paint
        setTimeout(loadApp, 100);
      }
    } else {
      // On desktop: Load immediately (no delay needed)
      loadApp();
    }
  }, []);

  // Show boot screen until MainApp is ready to load
  if (!shouldLoadApp) {
    return <Boot />;
  }

  // Once ready, load MainApp with Boot as fallback
  return (
    <Suspense fallback={<Boot />}>
      <MainApp />
    </Suspense>
  );
}
