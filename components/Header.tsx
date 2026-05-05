"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navItems = [
  { id: "inicio", label: "Inicio", href: "/" },
  { id: "politica", label: "Política", href: "/politica" },
  { id: "deportes", label: "Deportes", href: "/deportes" },
] as const;

const linkDesktop =
  "text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-500 transition-colors duration-200 hover:text-electric";

const linkDesktopActive = "text-electric";

const linkMobile =
  "flex min-h-12 items-center border-l-2 border-transparent pl-4 text-[12px] font-medium uppercase tracking-[0.18em] text-zinc-400 transition-colors active:bg-white/[0.04] hover:border-electric hover:text-electric";

const linkMobileActive = "border-electric text-electric";

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#030304]/95 backdrop-blur-sm">
      {menuOpen && (
        <button
          type="button"
          className="fixed inset-0 z-[45] bg-black/55 md:hidden"
          aria-label="Cerrar menú de navegación"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <div className="relative z-50 mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top,0px))] sm:gap-8 sm:px-6 sm:pb-3.5 sm:pt-[max(0.875rem,env(safe-area-inset-top,0px))]">
        <Link
          href="/"
          className="group flex min-w-0 flex-1 items-center gap-2 sm:gap-3 sm:flex-initial"
          onClick={() => setMenuOpen(false)}
        >
          <span
            className="hidden h-px w-6 shrink-0 bg-electric shadow-glow-electric sm:block"
            aria-hidden
          />
          <span className="min-w-0 truncate font-mono text-[12px] font-medium tracking-[-0.02em] text-white/95 sm:overflow-visible sm:whitespace-normal sm:text-[13px]">
            Huanchaco
            <span className="text-electric">.</span>
            Informa
          </span>
        </Link>

        <nav
          className="hidden items-center gap-10 md:flex"
          aria-label="Principal"
        >
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={`${linkDesktop} ${isActive(item.href) ? linkDesktopActive : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="relative z-50 flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-zinc-400 transition-colors hover:text-electric active:text-electric md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="sr-only">Menú</span>
          {menuOpen ? (
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.25}
              stroke="currentColor"
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.25}
              stroke="currentColor"
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 8h16M4 12h16M4 16h16"
              />
            </svg>
          )}
        </button>
      </div>

      <div
        id="mobile-nav"
        role={menuOpen ? "dialog" : undefined}
        aria-modal={menuOpen ? true : undefined}
        aria-hidden={!menuOpen}
        aria-label="Navegación"
        className={`relative z-50 overflow-hidden border-t border-white/[0.07] bg-[#030304] shadow-[0_24px_48px_-12px_rgba(0,0,0,0.9)] transition-[max-height,opacity] duration-200 ease-out md:hidden ${
          menuOpen
            ? "pointer-events-auto max-h-[min(70vh,calc(100dvh-3.5rem))] border-b border-white/[0.07] opacity-100"
            : "pointer-events-none max-h-0 border-b border-transparent opacity-0"
        }`}
      >
        <nav
          className="max-h-[min(70vh,calc(100dvh-3.5rem))] overflow-y-auto overscroll-contain px-2 py-2 sm:px-4"
          aria-label="Móvil"
        >
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={`${linkMobile} ${isActive(item.href) ? linkMobileActive : ""}`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
