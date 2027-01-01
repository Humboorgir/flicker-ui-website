"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function NavigationProgress() {
  const pathname = usePathname();
  const [isNavigating, setIsNavigating] = useState(false);

  useEffect(() => {
    function startNavigation(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        !(event.target instanceof Element)
      ) {
        return;
      }

      const link = event.target.closest("a");
      if (!link || link.target || link.hasAttribute("download")) return;

      const destination = new URL(link.href, window.location.href);
      if (destination.origin !== window.location.origin || destination.pathname === pathname) return;

      setIsNavigating(true);
    }

    document.addEventListener("click", startNavigation);
    return () => document.removeEventListener("click", startNavigation);
  }, [pathname]);

  useEffect(() => {
    setIsNavigating(false);
  }, [pathname]);

  if (!isNavigating) return null;

  return (
    <>
      <div className="navigation-progress" />
      <div className="navigation-progress-spinner" aria-label="Loading" role="status" />
    </>
  );
}
