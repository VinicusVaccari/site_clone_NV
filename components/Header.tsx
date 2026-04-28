"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  Globe,
  Search,
  Menu,
  X,
  Check,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";
import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import CTAButton from "./CTAButton";
import { LANGS, useLang } from "@/lib/i18n";
import { MEGA_BU } from "@/lib/megaMenu";

type MenuId = "on" | "businessUnits" | "contents" | "customer";

const MENU_FOR_HREF: Record<string, MenuId | null> = {
  "/on": "on",
  "/business-units": "businessUnits",
  "/success-stories": null,
  "/contents/blog": "contents",
  "/customer-area/contact-us": "customer",
};

export default function Header() {
  const { lang, setLang, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [activeBu, setActiveBu] = useState(0);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const bu = MEGA_BU[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!langOpen) return;
    const onClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [langOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setLangOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenMenu(null), 160);
  };
  const openFor = (id: MenuId | null) => {
    cancelClose();
    if (id) setOpenMenu(id);
    else setOpenMenu(null);
  };

  return (
    <header
      className={clsx(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        openMenu
          ? "bg-primary border-b border-white/5 py-3"
          : scrolled
          ? "bg-primary/95 backdrop-blur-md border-b border-white/5 py-3"
          : "bg-gradient-to-b from-deep/80 to-transparent py-5"
      )}
      onMouseLeave={scheduleClose}
    >
      <div className="container-x flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2" aria-label="Selbetti home">
          <Logo />
        </Link>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Main">
          {t.nav.main.map((item) => {
            const menuId = MENU_FOR_HREF[item.href] ?? null;
            const isOpen = openMenu === menuId && menuId !== null;
            return (
              <div
                key={item.href}
                onMouseEnter={() => openFor(menuId)}
              >
                <Link
                  href={item.href}
                  className={clsx(
                    "flex items-center gap-1 py-2 text-sm font-medium transition-colors",
                    isOpen ? "text-accent" : "text-white/90 hover:text-accent"
                  )}
                >
                  {item.label}
                </Link>
              </div>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <button
            aria-label={t.header.searchLabel}
            className="text-white/80 hover:text-accent transition-colors"
            onMouseEnter={() => openFor(null)}
          >
            <Search className="w-5 h-5" />
          </button>
          <div className="relative" ref={langRef}>
            <button
              aria-label={t.header.langLabel}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              onMouseEnter={() => openFor(null)}
              onClick={() => setLangOpen((v) => !v)}
              className="flex items-center gap-1.5 text-white/80 hover:text-accent transition-colors text-sm"
            >
              <Globe className="w-5 h-5" />
              <span>{lang}</span>
            </button>
            {langOpen && (
              <ul
                role="listbox"
                className="absolute right-0 mt-2 min-w-[160px] rounded-lg bg-deep/95 backdrop-blur-md border border-white/10 shadow-xl py-1 z-50"
              >
                {LANGS.map((l) => (
                  <li key={l.code}>
                    <button
                      role="option"
                      aria-selected={lang === l.code}
                      onClick={() => {
                        setLang(l.code);
                        setLangOpen(false);
                      }}
                      className={clsx(
                        "w-full flex items-center justify-between gap-3 px-3 py-2 text-sm text-left transition-colors",
                        lang === l.code
                          ? "text-accent"
                          : "text-white/80 hover:text-accent hover:bg-white/5"
                      )}
                    >
                      <span>{l.label}</span>
                      {lang === l.code && <Check className="w-4 h-4" />}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <CTAButton
            href="/customer-area/speak-to-a-specialist"
            variant="ghost"
            className="!py-2.5 !px-5 !text-sm"
          >
            {t.header.speakToSpecialist}
          </CTAButton>
        </div>

        <button
          aria-label={t.header.openMenu}
          className="lg:hidden text-white p-2"
          onClick={() => setMobileOpen(true)}
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mega menu panel */}
      <AnimatePresence>
        {openMenu && (
          <motion.div
            key="mega"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
            className="absolute left-0 right-0 top-full bg-primary border-t border-accent/25 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)] hidden lg:block"
          >
            <div className="container-x py-10">
              <AnimatePresence mode="wait">
                {openMenu === "businessUnits" && (
                  <motion.div
                    key="bu"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="grid grid-cols-[260px_1fr] gap-10"
                  >
                    <ul className="flex flex-col gap-0.5 border-r border-white/10 pr-6 -mr-1">
                      {bu.map((b, i) => {
                        const isActive = i === activeBu;
                        return (
                          <li key={b.slug}>
                            <button
                              onMouseEnter={() => setActiveBu(i)}
                              onFocus={() => setActiveBu(i)}
                              className={clsx(
                                "w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-md text-sm text-left transition-all",
                                isActive
                                  ? "bg-white/5 text-accent"
                                  : "text-white/80 hover:text-white hover:bg-white/[0.03]"
                              )}
                            >
                              <span className="font-medium">{b.label}</span>
                              <ChevronRight
                                className={clsx(
                                  "w-4 h-4 shrink-0 transition-transform",
                                  isActive ? "translate-x-0.5 text-accent" : "text-white/30"
                                )}
                              />
                            </button>
                          </li>
                        );
                      })}
                    </ul>

                    <motion.div
                      key={bu[activeBu].slug}
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="min-h-[260px]"
                    >
                      <div className="flex items-start justify-between gap-6 mb-6">
                        <div>
                          <span className="text-mint text-[11px] uppercase tracking-[0.22em] font-medium">
                            {t.businessUnitsPage.unitLabel}
                          </span>
                          <h3 className="mt-1 font-display font-bold text-white text-2xl md:text-[26px]">
                            {bu[activeBu].label}
                          </h3>
                          <p className="mt-2 text-muted text-sm max-w-xl">
                            {bu[activeBu].tagline}
                          </p>
                        </div>
                        <Link
                          href={`/business-units/${bu[activeBu].slug}`}
                          onClick={() => setOpenMenu(null)}
                          className="shrink-0 inline-flex items-center gap-2 text-accent hover:text-accent-hover text-sm font-medium"
                        >
                          {t.businessUnitsPage.seeUnit}
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      </div>

                      <div
                        className={clsx(
                          "grid gap-3",
                          bu[activeBu].items.length > 3
                            ? "grid-cols-2 xl:grid-cols-3"
                            : "grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
                        )}
                      >
                        {bu[activeBu].items.map((item) => (
                          <Link
                            key={item.label}
                            href={item.href}
                            onClick={() => setOpenMenu(null)}
                            className="group block p-4 rounded-md border border-transparent hover:border-mint/30 hover:bg-white/[0.03] transition-colors"
                          >
                            <div className="flex items-start gap-3">
                              <span className="mt-1 w-1.5 h-1.5 rounded-full bg-accent shrink-0 group-hover:scale-125 transition-transform" />
                              <div>
                                <p className="font-display font-semibold text-white group-hover:text-accent text-[15px]">
                                  {item.label}
                                </p>
                                <p className="mt-1 text-muted text-xs leading-relaxed">
                                  {item.desc}
                                </p>
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  </motion.div>
                )}

                {openMenu === "on" && (
                  <SimpleFlyout
                    key="on"
                    items={t.nav.on}
                    onPick={() => setOpenMenu(null)}
                  />
                )}
                {openMenu === "contents" && (
                  <SimpleFlyout
                    key="contents"
                    items={t.nav.contents}
                    onPick={() => setOpenMenu(null)}
                  />
                )}
                {openMenu === "customer" && (
                  <SimpleFlyout
                    key="customer"
                    items={t.nav.customer}
                    onPick={() => setOpenMenu(null)}
                  />
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-deep/98 backdrop-blur-xl lg:hidden overflow-y-auto">
          <div className="flex items-center justify-between px-5 py-5">
            <Logo />
            <button
              aria-label={t.header.closeMenu}
              className="text-white p-2"
              onClick={() => setMobileOpen(false)}
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <nav className="flex flex-col gap-6 px-6 pt-8 pb-12" aria-label="Mobile">
            {t.nav.main.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-white text-2xl font-display font-medium hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-6 flex items-center gap-2">
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  aria-pressed={lang === l.code}
                  className={clsx(
                    "flex items-center gap-1.5 px-3 py-2 rounded-md border text-sm transition-colors",
                    lang === l.code
                      ? "border-accent text-accent"
                      : "border-white/15 text-white/80 hover:text-accent hover:border-accent/50"
                  )}
                >
                  <Globe className="w-4 h-4" />
                  {l.code}
                </button>
              ))}
            </div>
            <div className="pt-4">
              <CTAButton href="/customer-area/speak-to-a-specialist">
                {t.header.speakToSpecialist}
              </CTAButton>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

function SimpleFlyout({
  items,
  onPick,
}: {
  items: ReadonlyArray<{ label: string; href: string }>;
  onPick: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 4 }}
      transition={{ duration: 0.15 }}
      className="max-w-3xl"
    >
      <ul className="grid grid-cols-2 md:grid-cols-3 gap-1">
        {items.map((i) => (
          <li key={i.href}>
            <Link
              href={i.href}
              onClick={onPick}
              className="group flex items-center gap-3 px-3 py-3 rounded-md border border-transparent hover:border-mint/30 hover:bg-white/[0.03] transition-colors"
            >
              <ChevronRight className="w-4 h-4 text-mint group-hover:text-accent group-hover:translate-x-0.5 transition-all" />
              <span className="font-display font-medium text-white group-hover:text-accent text-sm">
                {i.label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="relative w-9 h-9 flex items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-accent blur-md opacity-50" />
        <span className="relative font-display font-extrabold text-white text-lg">S</span>
      </div>
      <span className="font-display font-extrabold tracking-tight text-white text-xl">
        selbetti
      </span>
    </div>
  );
}
