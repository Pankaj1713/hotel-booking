import { useCallback, useEffect, useRef, useState } from "react";

export const pluralize = (count: any, word: any) => {
  return `${count} ${word}${count > 1 ? "s" : ""}`;
};

export const getS3Key = (url: any) => {
  return decodeURIComponent(url.split(".amazonaws.com/")[1]);
};

export function useActiveSection(
  sectionIds: readonly string[],
  offset = 120
): [string, (id: string) => void] {
  const [active, setActive] = useState<string>(sectionIds[0] || "");
  const lastScrollY = useRef<number>(0);
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      if (rafId.current != null) return;

      rafId.current = window.requestAnimationFrame(() => {
        rafId.current = null;
        if (window.scrollY === lastScrollY.current) return;
        lastScrollY.current = window.scrollY;

        let current = "";
        for (const section of sectionIds) {
          const el = document.getElementById(section);
          if (!el) continue;
          const top = el.getBoundingClientRect().top;
          if (top <= offset) current = section;
        }
        if (current && current !== active) setActive(current);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId.current != null) window.cancelAnimationFrame(rafId.current);
    };
  }, [active, sectionIds, offset]);

  const scrollToSection = useCallback((id: string) => {
    const element = document.getElementById(id);
    if (!element) return;
    const offsetPx = -100;
    const y = element.getBoundingClientRect().top + window.scrollY + offsetPx;
    window.scrollTo({ top: y, behavior: "smooth" });
  }, []);

  return [active, scrollToSection];
}

export function useOutsideClick(
  refs: React.RefObject<HTMLElement | null>[],
  handler: (e: MouseEvent) => void,
  deps: React.DependencyList = []
) {
  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      const target = e.target as Node;
      const inside = refs.some((r) => r.current && r.current.contains(target));
      if (!inside) handler(e);
    };
    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, deps);
}
