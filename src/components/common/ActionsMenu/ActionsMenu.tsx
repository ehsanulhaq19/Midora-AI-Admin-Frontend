"use client";

import BulletCircleBlack from "@/icons/bullet-circle-black";
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type Action = {
  label: string;
  onClick?: () => void;
};

interface ActionsMenuProps {
  actions?: Action[];
  className?: string;
  align?: "right" | "left";
}

export default function ActionsMenu({
  actions = [{ label: "Add" }, { label: "Edit" }],
  className = "",
  align = "right",
}: ActionsMenuProps) {
  const [open, setOpen] = useState(false);
  const leaveTimer = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [menuCoords, setMenuCoords] = useState<{
    top: number;
    left?: number;
    right?: number;
  } | null>(null);

  useEffect(() => {
    return () => {
      if (leaveTimer.current) window.clearTimeout(leaveTimer.current);
    };
  }, []);

  function handleMouseEnter() {
    if (leaveTimer.current) window.clearTimeout(leaveTimer.current);
    // compute menu position before opening to avoid clipping
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const scrollX = window.scrollX || window.pageXOffset;
      const scrollY = window.scrollY || window.pageYOffset;
      if (align === "right") {
        setMenuCoords({
          top: rect.bottom + scrollY,
          right: Math.max(8, window.innerWidth - rect.right - scrollX),
        });
      } else {
        setMenuCoords({
          top: rect.bottom + scrollY,
          left: rect.left + scrollX,
        });
      }
    }
    setOpen(true);
  }

  function handleMouseLeave() {
    // small delay so menu doesn't flicker when moving cursor
    leaveTimer.current = window.setTimeout(() => setOpen(false), 150);
  }

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative inline-block  ${className}`}
    >
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        className={`overflow-hidden truncate text-[#281D1B] text-[15px] leading-[20px] font-normal focus:outline-none dark:text-[var(--Color-Text-Text-Neutral,#FFF)]`}
        style={{ fontFamily: '"Public Sans", sans-serif' }}
      >
        ...
      </button>

      {/* Render menu into a portal so it's not clipped by table cells */}
      {open && menuCoords
        ? createPortal(
            <div
              className="z-50"
              style={{
                position: "fixed",
                top: menuCoords.top,
                left: menuCoords.left,
                right: menuCoords.right,
                width: 160,
                animation: "fadeInScale .14s ease-out",
                transformOrigin: align === "right" ? "top right" : "top left",
              }}
            >
              <div className="bg-white dark:bg-gray-950 border border-gray-200 rounded-xl shadow-lg overflow-hidden ring-1 ring-black/5">
                <ul className="py-1">
                  {actions.map((a, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-3 px-3 py-2 text-sm text-[#281D1B] cursor-pointer transition-colors duration-120 dark:text-[var(--Color-Text-Text-Neutral,#FFF)]"
                      onClick={() => {
                        a.onClick?.();
                        setOpen(false);
                      }}
                    >
                      <BulletCircleBlack className="w-[6px] h-[6px]" />
                      <span className="truncate">{a.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>,
            document.body,
          )
        : null}

      <style jsx>{`
        @keyframes fadeInScale {
          0% {
            opacity: 0;
            transform: scale(0.96);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}
