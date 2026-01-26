"use client";

import React, { useState, useEffect } from "react";
import { useAppSelector } from "@/store/hooks";
import { useRouter, usePathname } from "next/navigation";
import DashboardIcon from "@/icons/dashboard-icon";
import UsersIcon from "@/icons/users-icon";
import PaymentIcon from "@/icons/payment-icon";
import MidoraIcon from "@/icons/midora-icon";
import ModelConfigurationIcon from "@/icons/model-configuration-icon";
import AdminIcon from "@/icons/admin-icon";
import ReportsIcon from "@/icons/reports-icon";
import { Tooltip } from "../ui/tooltip";
import { LogoOnly } from "@/icons/logo-only";
import { MinusSquare } from "@/icons/minus-square";
import { useTheme } from "@/hooks/use-theme";
import { useTranslation } from '@/hooks/use-language'
import { LogoText } from "@/icons/logo-text";

interface MenuItem {
  id: string;
  labelKey: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

const menuItems: MenuItem[] = [
  { id: "dashboard", labelKey: "common.dashboard", icon: DashboardIcon },
  { id: "users", labelKey: "users.title", icon: UsersIcon },
  { id: "payments", labelKey: "common.payments", icon: PaymentIcon },
  { id: "midora-products", labelKey: "common.midoraProducts", icon: MidoraIcon },
  {
    id: "model-configuration",
    labelKey: "modelConfiguration.title",
    icon: ModelConfigurationIcon,
  },
  { id: "admin", labelKey: "common.admin", icon: AdminIcon },
  { id: "reports", labelKey: "common.reports", icon: ReportsIcon },
];

export const AdminSidebar: React.FC = () => {
  const { t } = useTranslation()
  // Start shrunk on small screens (< 1024px), expanded on desktop
  const [isManuallyShrunk, setIsManuallyShrunk] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.innerWidth < 1024;
  });

  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.innerWidth < 1024;
  });

  // Track if sidebar is open on mobile (< 1024px)
  const [isMobileOpen, setIsMobileOpen] = useState<boolean>(false);
  const [logoHovered, setLogoHovered] = useState(false);

  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const router = useRouter();
  const pathname = usePathname();
  const currentRoot = (pathname || "").split("/")?.[1] || "";

  // Auto-detect mobile/tablet screens and update state
  useEffect(() => {
    const handleResize = () => {
      const wasMobile = isMobile;
      const nowMobile = window.innerWidth < 1024;
      setIsMobile(nowMobile);

      // If switching from mobile to desktop, close mobile sidebar
      if (wasMobile && !nowMobile) {
        setIsMobileOpen(false);
      }
      // If switching from desktop to mobile, close sidebar
      if (!wasMobile && nowMobile) {
        setIsMobileOpen(false);
        setIsManuallyShrunk(true);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isMobile]);

  // Determine if sidebar should be shrunk
  const isShrunk = isManuallyShrunk;

  const handleToggleSidebar = () => {
    // On mobile, toggle both open state and expanded state
    if (isMobile) {
      const willBeOpen = !isMobileOpen;
      setIsMobileOpen(willBeOpen);
      // Expand when opening, shrink when closing
      setIsManuallyShrunk(!willBeOpen);
    } else {
      // On desktop, just toggle shrink state
      setIsManuallyShrunk(!isManuallyShrunk);
    }
  };

  const handleMobileClose = () => {
    setIsMobileOpen(false);
    setIsManuallyShrunk(true);
  };

  // Determine effective open state: on mobile, use isMobileOpen; otherwise always open
  const effectiveIsOpen = isMobile ? isMobileOpen : true;

  const user: any = useAppSelector((s) => s.auth.user);

  const getInitials = (first?: string | null, last?: string | null) => {
    const f = first?.trim()?.[0]?.toUpperCase() || "U";
    const l = last?.trim()?.[0]?.toUpperCase() || "";
    return f + l;
  };

  return (
    <>
      {/* Mobile toggle button */}
      {isMobile && !isMobileOpen && (
        <button
          type="button"
          onClick={handleToggleSidebar}
          className="fixed top-2 left-2 z-[70] lg:hidden flex items-center justify-center w-10 h-10 rounded-lg transition-all duration-200 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4392] bg-gradient-to-br from-[#E8D5F5] to-[#C5A8E0] shadow-lg"
          aria-label={t('common.sidebar.open') || 'Open sidebar'}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="#1F1740"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      )}

      {/* Mobile overlay */}
      {effectiveIsOpen && !isShrunk && isMobile && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-black/50 backdrop-blur-sm"
          onClick={handleMobileClose}
        />
      )}

      {/* Sidebar - only render when open on mobile or always on desktop */}
      {effectiveIsOpen && (
        <aside
          className={`
            top-0 left-0 transform transition-all duration-300 ease-in-out
            ${
              effectiveIsOpen
                ? "translate-x-0"
                : "-translate-x-full lg:translate-x-0"
            }
            ${isShrunk ? "w-[70px]" : "w-[282px]"}
           bg-[color:var(--tokens-color-surface-surface-neutral)]
            flex flex-col h-screen pointer-events-auto
            border-r border-[#E0E0E0]
            ${
              isShrunk
                ? "fixed lg:relative z-[60] lg:z-auto"
                : "fixed lg:relative z-[60] lg:z-auto"
            }
          `}
        >
          {/* Header */}
          <div
            className={`flex flex-col items-start flex-shrink-0 ${
              isShrunk ? "pb-4" : "pb-6"
            }`}
          >
            <div
              className={`flex items-center mt-4 ${
                isShrunk ? "mb-2 " : "mb-6"
              } py-0 relative w-full transition-all duration-300 ${
                isShrunk ? "px-2 justify-center" : "px-5 justify-between"
              }`}
            >
              {isShrunk ? (
                <Tooltip content={t('common.icon')} position="right">
                  <button
                    type="button"
                    onClick={handleToggleSidebar}
                    onMouseEnter={() => setLogoHovered(true)}
                    onMouseLeave={() => setLogoHovered(false)}
                    className="group relative flex items-center justify-center rounded-lg p-2 transition-all duration-200 hover:bg-[color:var(--tokens-color-surface-surface-tertiary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--tokens-color-text-text-brand)]"
                    aria-label={t('common.sidebar.shrink') || 'Expand sidebar'}
                  >
                    {logoHovered ? (
                      <MinusSquare
                        className="w-5 h-5 transition-transform group-hover:scale-105"
                        color="var(----tokens-color-text-text-primary)"
                      />
                    ) : isDark ? (
                      <img
                        src="/admin/img/dark_logo.svg"
                        alt="Logo"
                        className="h-5 w-auto transition-transform group-hover:scale-105"
                      />
                    ) : (
                      <LogoOnly className="w-5 h-5 transition-transform group-hover:scale-105" />
                    )}
                  </button>
                </Tooltip>
              ) : (
                <>
                  {isDark ? (
                    <img
                      src="/admin/img/dark-logo-text.png"
                      alt="Logo"
                      className="!w-[142px] !h-[36px]"
                    />
                  ) : (
                    <LogoText className="relative aspect-[1] !w-[142px] !h-[36px]" />
                  )}
                  <Tooltip content={t('common.icon')} position="right">
                    <button
                      type="button"
                      onClick={handleToggleSidebar}
                      className="p-1 hover:bg-[color:var(--tokens-color-surface-surface-tertiary)] rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--tokens-color-text-text-brand)]"
                      aria-label={t('common.sidebar.shrink') || 'Shrink sidebar'}
                    >
                      <MinusSquare
                        className="w-5 h-5"
                        color="var(----tokens-color-text-text-primary)"
                      />
                    </button>
                  </Tooltip>
                </>
              )}
            </div>
          </div>

          {/* Navigation Menu */}
          <nav
            className={`flex-1 overflow-y-auto overflow-x-hidden ${
              isShrunk ? "px-2" : "px-4"
            } py-2`}
          >
            <ul className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                // add extra 24px gap after Midora Products
                const liClass = item.id === "midora-products" ? "!mb-6" : "";
                const isSelected = currentRoot === item.id;
                return (
                  <li key={item.id} className={liClass}>
                    {isShrunk ? (
                      <Tooltip content={t(item.labelKey)} position="right">
                        <button
                          type="button"
                          onClick={() => router.push(`/${item.id}`)}
                          className={`w-full flex items-center justify-center p-3 rounded-lg transition-colors ${
                            isSelected
                              ? "text-[var(--tokens-color-text-text-brand)]"
                              : "text-[#1F1740] dark:text-[color:var(--tokens-color-text-text-neutral)]"
                          } `}
                        >
                          <Icon
                            width="24"
                            height="24"
                            className={
                              isSelected
                                ? "text-[var(--tokens-color-text-text-brand)]"
                                : "text-[#1F1740] dark:text-[#fff]"
                            }
                          />
                        </button>
                      </Tooltip>
                    ) : (
                      <button
                        type="button"
                        onClick={() => router.push(`/${item.id}`)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                          isSelected
                            ? "text-[var(--tokens-color-text-text-brand)]"
                            : "text-[#1F1740]"
                        } `}
                      >
                        <Icon
                          width="24"
                          height="24"
                          className="dark:text-[#fff]"
                        />
                        <span className="text-base dark:text-[color:var(--tokens-color-text-text-neutral)] font-normal leading-[140%] font-[Poppins]">
                          {t(item.labelKey)}
                        </span>
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Footer */}
          {
            <div
              className={`flex flex-col w-full items-start gap-2.5 flex-shrink-0 relative ${
                isShrunk ? "p-2 items-center" : "p-2.5"
              }`}
            >
              {isShrunk ? (
                <button
                  // onClick={handleAccountClick}
                  className="w-10 h-10 rounded-lg flex items-center justify-center transition-colors hover:bg-[color:var(--tokens-color-surface-surface-tertiary)]"
                  style={{
                    backgroundColor:
                      "var(--tokens-color-surface-surface-primary)",
                  }}
                  title={t('common.user')}
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-white text-xs font-semibold">
                    {getInitials(user?.first_name, user?.last_name)}
                  </div>
                </button>
              ) : (
                <button
                  // onClick={handleAccountClick}
                  className="sidebar-menu-item flex items-center gap-2 px-3 py-2 rounded-[var(--premitives-corner-radius-corner-radius-5)] relative w-full hover:bg-[color:var(--tokens-color-surface-surface-tertiary)] transition-colors"
                  style={{
                    backgroundColor:
                      "var(--tokens-color-surface-surface-primary)",
                  }}
                  title={t('common.user')}
                >
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-white font-semibold flex-shrink-0">
                    {getInitials(user?.first_name, user?.last_name)}
                  </div>
                  <div className="flex flex-col items-start grow gap-1 flex-1 relative">
                    <div
                      className="font-h02-heading02 w-fit tracking-[var(--h05-heading05-letter-spacing)] [font-style:var(--h05-heading05-font-style)] font-[number:var(--h02-heading02-font-weight)] text-center whitespace-nowrap leading-[var(--h05-heading05-line-height)] relative"
                      style={{ color: "var(--tokens-color-text-text-brand)" }}
                    >
                      {user
                        ? `${user.first_name ?? ""} ${user.last_name ?? ""}`.trim()
                        : t('common.user')}
                    </div>
                    <div
                      className="font-h02-heading02 w-fit tracking-[var(--text-small-letter-spacing)] text-[14px] [font-style:var(--text-small-font-style)] font-[number:var(--text-small-font-weight)] text-center whitespace-nowrap leading-[var(--text-small-line-height)] relative"
                      color="var(--tokens-color-text-text-inactive-2)"
                    >
                      {t('common.admin')}
                    </div>
                  </div>
                </button>
              )}

              {/* Dropdown Menu removed (not used) */}
            </div>
          }
        </aside>
      )}
    </>
  );
};
