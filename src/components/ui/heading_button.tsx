"use client"

import { ChevronDown } from "@/icons/chevron-down";
import SearchIcon from "@/icons/search-icon";
import { LogOut, Sun, Moon } from "lucide-react";
import { useLogout } from "@/api/hooks/useAuth";
import React, { useState, useRef, useEffect } from "react";
import { useAppSelector } from "@/store/hooks";
import BackButtonIcon from "@/icons/back-button";
import { useTheme } from "@/hooks/use-theme";
import { useTranslation } from '@/hooks/use-language'

export default function HeadingButton({
  heading = "Dashboard",
  showBackButton = false,
  onBack,
}: {
  heading?: string;
  onBack?: () => void;
  showBackButton?: boolean;
}) {
  const { t } = useTranslation()
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const logout = useLogout();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);
  const closeTimer = useRef<number | null>(null);
  const user: any = useAppSelector((s) => s.auth.user);

  const getInitials = (first?: string | null, last?: string | null) => {
    const f = first?.trim()?.[0]?.toUpperCase() || "U";
    const l = last?.trim()?.[0]?.toUpperCase() || "";
    return f + l;
  };

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleTheme = () => {
    if (!setTheme) return;
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <div className="w-full flex items-center justify-between lg:static fixed top-0 left-0 right-0 z-50 bg-[color:var(--tokens-color-surface-surface-neutral)] px-4 py-3 lg:px-0 lg:py-0 lg:z-auto lg:bg-transparent">
      {/* {showBackButton && onBack && (
        <div className="flex gap-3 items-center justify-center">
          <div onClick={onBack} className="hidden lg:block cursor-pointer"  >
            <BackButtonIcon color={isDark ? "white" : "black"} />
          </div>
          <h2 className="app-text-secondary dark:text-[color:var(--tokens-color-text-text-neutral)] ml-10 lg:ml-0 lg:mt-0 !font-[Poppins] !text-[24px] font-normal leading-[24px] tracking-[-1.2px]">
            {heading === 'Dashboard' ? t('common.dashboard') : heading}
          </h2>
           <div onClick={onBack} className="mr-4 lg:hidden cursor-pointer">
            <BackButtonIcon color={isDark ? "white" : "black"} />
          </div>
        </div>
      )} */}
      {!showBackButton && (
        <h2 className="app-text-secondary ml-10 lg:ml-0 lg:mt-0 !font-[Poppins] !text-[24px] font-normal leading-[24px] tracking-[-1.2px]">
          {heading === 'Dashboard' ? t('common.dashboard') : heading}
        </h2>
      )}
      <div className="flex items-center justify-center gap-2">
        <div className="flex items-center justify-center w-[48px] h-[48px] pt-[11px] pb-[13px] pl-[11px] pr-[13px] dark:bg-[#303030] dark:rounded-2xl dark:px-4 dark:py-3">
          <SearchIcon className="text-[#1F1740] dark:text-white" />
        </div>

        {/* Theme toggle button */}
        <button
          onClick={toggleTheme}
          aria-pressed={isDark}
          title={isDark ? t('common.switchToLightMode') : t('common.switchToDarkMode')}
          className="flex items-center justify-center w-[40px] h-[40px] bg-[rgb(238,242,255)] dark:bg-[#303030] rounded-[10px]"
        >
          {isDark ? (
            <Sun className="w-5 h-5 text-white" />
          ) : (
            <Moon className="w-5 h-5 text-[#4F46E5]" />
          )}
        </button>

        <div
          ref={ref}
          className="relative"
          tabIndex={0}
          onMouseEnter={() => {
            // cancel any pending close
            if (closeTimer.current) {
              window.clearTimeout(closeTimer.current);
              closeTimer.current = null;
            }
            setOpen(true);
          }}
          onMouseLeave={() => {
            // small delay to allow pointer to move into dropdown
            if (closeTimer.current) window.clearTimeout(closeTimer.current);
            closeTimer.current = window.setTimeout(() => {
              setOpen(false);
              closeTimer.current = null;
            }, 160);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setOpen((v) => !v);
            }
            if (e.key === "Escape") setOpen(false);
          }}
          aria-haspopup="menu"
          aria-expanded={open}
        >
          <div className="flex items-center cursor-pointer gap-2">
            <div className="flex items-center justify-center w-[48px] h-[48px] pt-[11px] pb-[13px] bg-[rgb(238,242,255)] dark:bg-[#303030] rounded-[36px]">
              <p className="text-[#4F46E5] dark:text-[color:var(--tokens-color-text-text-neutral)] text-center font-['Plus_Jakarta_Sans'] text-[18px] font-extrabold leading-[24px] tracking-[-0.144px]">
                {getInitials(user?.first_name, user?.last_name)}
              </p>
            </div>
            <ChevronDown className="w-6 h-6" />
          </div>

          {open && (
            <div
              onMouseEnter={() => {
                if (closeTimer.current) {
                  window.clearTimeout(closeTimer.current);
                  closeTimer.current = null;
                }
              }}
              onMouseLeave={() => {
                if (closeTimer.current) window.clearTimeout(closeTimer.current);
                closeTimer.current = window.setTimeout(() => {
                  setOpen(false);
                  closeTimer.current = null;
                }, 160);
              }}
              className="absolute right-0 mt-3 w-48 bg-white dark:bg-black rounded-md shadow-lg ring-1 ring-black ring-opacity-5 z-50 transition ease-in-out duration-150"
            >
              <div className="py-2">
                <button
                  onClick={() => {
                    logout.mutate();
                    setOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-4 py-2 text-sm text-left "
                >
                  <LogOut size={16} />
                  <span>{t('common.logout')}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}