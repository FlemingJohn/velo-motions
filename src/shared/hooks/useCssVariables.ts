import { useEffect, useLayoutEffect, useRef } from "react";

const useSafeLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function useCssVariables<T extends HTMLElement>(
  variables: Record<string, string>
) {
  const elementRef = useRef<T>(null);

  useSafeLayoutEffect(() => {
    const element = elementRef.current;
    if (!element) {
      return;
    }

    for (const [name, value] of Object.entries(variables)) {
      element.style.setProperty(name, value);
    }
  });

  return elementRef;
}
