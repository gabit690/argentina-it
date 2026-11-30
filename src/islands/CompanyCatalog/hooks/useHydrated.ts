import { useLayoutEffect, useState } from "preact/hooks";

export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useLayoutEffect(() => {
    setHydrated(true);
  }, []);
  return hydrated;
}
