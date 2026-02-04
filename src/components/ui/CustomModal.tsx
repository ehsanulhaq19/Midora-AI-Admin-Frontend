"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useTheme } from "@/hooks/use-theme";
import CloseIcon from "@/icons/close-icon";
import CustomButton from "../common/Button/CustomButton";

type CustomModalProps = {
  title?: string;
  open?: boolean;
  onClose: () => void;
  onConfirm?: () => void;
  children?: React.ReactNode;
  className?: string;
  confirmLabel?: string;
  cancelLabel?: string;
};

export default function CustomModal({
  title,
  open = false,
  onClose,
  onConfirm,
  children,
  className,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
}: CustomModalProps) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);
  const animationDuration = 240;

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted) return;
    const prev = document.body.style.overflow;
    if (visible && !closing) document.body.style.overflow = "hidden";
    else document.body.style.overflow = prev;
    return () => {
      document.body.style.overflow = prev;
    };
  }, [visible, mounted, closing]);

  useEffect(() => {
    if (!mounted) return;
    if (open) {
      setClosing(false);
      setVisible(false);
      requestAnimationFrame(() => setVisible(true));
    } else {
      setVisible(false);
    }
  }, [open, mounted]);

  const handleRequestClose = () => {
    setVisible(false);
    setClosing(true);
    setTimeout(() => {
      setClosing(false);
      onClose();
    }, animationDuration);
  };

  if (!mounted) return null;

  const portal = (
    <div
      className={`fixed inset-0 z-50 ${visible || closing ? "" : "pointer-events-none"}`}
    >
      <div
        onClick={handleRequestClose}
        className={`absolute inset-0 bg-black/40 transition-opacity ${
          visible && !closing ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      <div
        role="dialog"
        aria-modal="true"
        className={`absolute inset-0 flex items-center justify-center p-4`}
      >
        <div
          className={`w-full max-w-[720px] bg-[var(--tokens-color-surface-surface-primary,#fff)] rounded-2xl shadow-xl transform transition-all duration-240 overflow-y-visible ${
            visible && !closing ? "scale-100 opacity-100" : "scale-95 opacity-0"
          } ${className ?? ""}`}
          // style={{ overflow: "hidden" }}
        >
          <header className="flex items-center justify-between p-6">
            <h3
              className={`text-[24px] font-[Poppins] text-[var(--Color-Text-Text-Secondary,#1F1740)] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]`}
            >
              {title}
            </h3>
            <button
              onClick={handleRequestClose}
              aria-label="Close"
              className="p-1"
            >
              <CloseIcon color={isDark ? "#595959" : undefined} />
            </button>
          </header>

          <div className="px-6 pb-6" style={{ scrollbarGutter: "stable" }}>
            {children}
          </div>

          <footer className="flex items-center justify-end gap-3 px-6 py-4 bg-transparent">
            <CustomButton onClick={handleRequestClose} variant="secondary">
              {cancelLabel}
            </CustomButton>
            <CustomButton
            variant="third"
              onClick={() => {
                if (onConfirm) onConfirm();
                handleRequestClose();
              }}
            >
              {confirmLabel}
            </CustomButton>
          </footer>
        </div>
      </div>
    </div>
  );

  return createPortal(portal, document.body);
}
