"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type PopoverProps = {
  anchorRef: React.RefObject<HTMLElement | null>;
  open: boolean;
  onClose: () => void;
  containerRef?: React.RefObject<HTMLElement | null>;
  width?: number;
  height?: number;
  children: React.ReactNode;
};

export function Popover({
  anchorRef,
  open,
  onClose,
  containerRef,
  width = 520,
  height = 700,
  children,
}: PopoverProps) {
  const popRef = useRef<HTMLDivElement | null>(null);

  const [style, setStyle] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
  } | null>(null);

  /* ---------------- ESC CLOSE ---------------- */
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  /* ---------------- POSITION CALC ---------------- */
  useLayoutEffect(() => {
    if (!open || !anchorRef.current) return;

    const anchor = anchorRef.current;
    const rect = anchor.getBoundingClientRect();

    const viewportHeight = window.innerHeight;
    const scrollY = window.scrollY;

    const preferredWidth = Math.min(width, window.innerWidth - 16);

    const spaceBelow = viewportHeight - rect.bottom - 8;
    const spaceAbove = rect.top - 8;

    const minHeight = 220;
    const openBelow = spaceBelow >= minHeight || spaceBelow >= spaceAbove;

    const finalHeight = Math.max(
      minHeight,
      Math.min(height, openBelow ? spaceBelow : spaceAbove)
    );

    let left = rect.left + rect.width / 2 - preferredWidth / 2;

    left = Math.max(8, Math.min(left, window.innerWidth - preferredWidth - 8));

    const top = openBelow
      ? rect.bottom + 8 + scrollY
      : rect.top + scrollY - finalHeight - 8;

    setStyle({
      left,
      top,
      width: preferredWidth,
      height: finalHeight,
    });
  }, [open, anchorRef, width, height]);

  /* ---------------- OUTSIDE CLICK ---------------- */
  useEffect(() => {
    if (!open) return;

    const onMouseDown = (e: MouseEvent) => {
      const target = e.target as Node;

      const insidePopover = popRef.current?.contains(target) ?? false;
      const insideAnchor = anchorRef.current?.contains(target) ?? false;
      const insideContainer = containerRef?.current?.contains(target) ?? false;

      if (!insidePopover && !insideAnchor && !insideContainer) {
        onClose();
      }
    };

    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, [open, onClose, anchorRef, containerRef]);

  if (!open || !style) return null;

  /* ---------------- RENDER ---------------- */
  return createPortal(
    <div
      ref={popRef}
      role="dialog"
      aria-modal="false"
      className="rounded-3xl bg-white shadow-2xl z-[10]"
      style={{
        position: "absolute",
        left: style.left,
        top: style.top,
        width: style.width,
        overflowY: "auto",
      }}
    >
      {children}
    </div>,
    document.body
  );
}
