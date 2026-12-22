import { useSyncExternalStore } from "react";

/**
 * Portrait / narrow screens (phones, portrait tablets, thin windows) get the
 * mobile design; everything wider keeps the 16:9 desktop design.
 */
const QUERY = "(max-aspect-ratio: 4/5)";

function subscribe(onChange: () => void) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

export default function useIsMobile() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
