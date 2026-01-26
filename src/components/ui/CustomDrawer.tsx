"use client";

import { useTheme } from "@/hooks/use-theme";
import CloseIcon from "@/icons/close-icon";
import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";

type CustomDrawerProps = {
  title: string;
  onClose: () => void;
  open?: boolean;
  children?: React.ReactNode;
  className?: string;
};

export default function CustomDrawer({
  title,
  onClose,
  open = false,
  children,
  className,
}: CustomDrawerProps) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);
  const animationDuration = 300; // ms — keep in sync with CSS duration

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const prev = document.body.style.overflow;
    if (visible && !closing) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = prev;
    }
    return () => {
      document.body.style.overflow = prev;
    };
  }, [visible, mounted, closing]);

  useEffect(() => {
    if (!mounted) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleRequestClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [mounted]);

  // control visible when `open` prop changes to allow entrance animation
  useEffect(() => {
    if (!mounted) return;
    if (open) {
      setClosing(false);
      // ensure we start from hidden, then on next frame show to trigger transition
      setVisible(false);
      requestAnimationFrame(() => setVisible(true));
    } else {
      // hide immediately (exit animation will be triggered by visible->false)
      setVisible(false);
    }
  }, [open, mounted]);

  // Request close: play exit animation, then call parent's onClose
  const callingRef = React.useRef(false);
  const handleRequestClose = () => {
    if (callingRef.current) return;
    callingRef.current = true;
    // start exit animation
    setVisible(false);
    setClosing(true);
    // wait for animation to finish then call onClose and reset
    setTimeout(() => {
      setClosing(false);
      callingRef.current = false;
      onClose();
    }, animationDuration);
  };

  if (!mounted) return null;

  const portalContent = (
    <div
      className={`fixed inset-0 z-50 ${visible || closing ? "" : "pointer-events-none"}`}
    >
      {/* Backdrop */}
      <div
        onClick={handleRequestClose}
        className={`absolute inset-0 bg-black/40 transition-opacity ${
          visible && !closing ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Drawer */}
      <aside
        className={`absolute  overflow-x-hidden right-0 top-0 h-screen overflow-y-auto mb-24 max-w-[665px] w-full md:m-4 bg-[var(--tokens-color-surface-surface-primary,#fff)] rounded-[20px] p-10 flex flex-col items-start gap-9 shadow-xl transform transition-transform duration-300 ${
          visible && !closing ? "translate-x-0" : "translate-x-full"
        } ${className ?? ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="custom-drawer-title"
      >
        <header className="w-full flex items-center justify-between">
          <h2
            id="custom-drawer-title"
            className="
  text-[var(--Color-Text-Text-Secondary,#1F1740)]
  dark:text-[var(--Color-Text-Text-Neutral,#FFF)]
  font-[Poppins]
  text-[24px]
  font-normal
  leading-[1]
  tracking-[-1.2px]
"
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={handleRequestClose}
            aria-label="Close"
            className="text-gray-500 hover:text-gray-700 focus:outline-none"
          >
            {/* Close icon */}

            <CloseIcon color={isDark ? "#595959" : undefined} />
          </button>
        </header>

        <div className="w-full flex-1 " style={{ scrollbarGutter: "stable" }}>
          {children}
        </div>
      </aside>
    </div>
  );

  return createPortal(portalContent, document.body);
}
