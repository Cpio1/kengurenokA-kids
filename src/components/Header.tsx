"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SECTION_IDS } from "@/lib/i18n";
import { asset, CONTACTS } from "@/lib/site";
import { A11yPanel } from "./A11yPanel";
import { useSettings } from "./Providers";
import { Deco, Glyph, OutLink, WhatsAppGlyph } from "./ui";

/** Какая секция сейчас под шапкой. */
function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -59% 0px" },
    );
    document.querySelectorAll("main > section[id]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);
  return active;
}

function LangSwitch() {
  const { lang, setLang, t } = useSettings();
  return (
    <div role="group" aria-label={t.ui.language} className="outline-hc flex rounded-full bg-mint p-0.5 sm:p-1">
      {(["kk", "ru"] as const).map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className={`min-h-9 min-w-9.5 rounded-full px-1 text-[0.82rem] sm:min-w-11 sm:text-sm font-extrabold transition-colors duration-200 ${
            lang === code ? "bg-pine text-cream" : "text-pine hover:bg-cream"
          }`}
        >
          {code === "kk" ? "ҚАЗ" : "РУС"}
        </button>
      ))}
    </div>
  );
}

const MENU_ICONS = ["seedling", "red_apple", "musical_notes", "camera", "orange_heart", "page_facing_up", "round_pushpin"];

export function Header() {
  const { t, a11y } = useSettings();
  const active = useActiveSection();
  const [menuOpen, setMenuOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);

  // Крупный шрифт не помещается в строку — в спецверсии меню всегда за кнопкой
  const inline = !a11y.on;

  const openMenu = () => {
    menuRef.current?.showModal();
    setMenuOpen(true);
  };
  const closeMenu = () => menuRef.current?.close();

  return (
    <header className="sticky top-0 z-40 h-(--header-h) bg-cream shadow-[0_2px_0_0_var(--color-mint)]">
      <a
        href="#main"
        className="btn btn-pine btn-sm absolute top-2 left-2 z-10 -translate-y-24 opacity-0 focus:translate-y-0 focus:opacity-100"
      >
        {t.skip}
      </a>
      <div className="wrap flex h-full max-w-[86rem]! items-center justify-between gap-1.5 px-3! sm:gap-3 sm:px-6!">
        <a href="#top" aria-label={t.toTop} className="group flex min-w-0 items-center gap-1.5 sm:gap-2">
          <img
            src={asset("/illustrations/joey.svg")}
            alt=""
            width={45}
            height={42}
            className="h-8 w-auto xs:h-9 transition-transform duration-200 group-hover:-translate-y-1 lg:h-[2.9rem]"
          />
          <span className="brand-text leading-none max-[345px]:sr-only">
            <span className="block font-display text-[0.92rem] font-extrabold whitespace-nowrap text-pine xs:text-base sm:text-lg lg:text-xl">Кенгуренок-А</span>
            <span className="hidden text-xs font-bold text-moss xs:block">{t.brandNote}</span>
          </span>
        </a>

        {inline && (
          <nav aria-label={t.ui.mainNav} className="hidden nav:block">
            <ul className="flex items-center">
              {SECTION_IDS.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? "true" : undefined}
                    className="relative block px-[0.68rem] py-2 text-[0.97rem] font-bold whitespace-nowrap text-pine hover:text-moss"
                  >
                    {t.nav[id]}
                    {active === id && (
                      // прыжок кенгуру под активным пунктом
                      <motion.svg layoutId="nav-hop" viewBox="0 0 40 8" aria-hidden="true" className="absolute bottom-0 left-1/2 -ml-5 h-2 w-10 text-orange">
                        <path d="M2 7Q11 -3 20 7Q29 -3 38 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                      </motion.svg>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <LangSwitch />
          <button
            type="button"
            onClick={() => setPanelOpen(true)}
            aria-label={t.a11y.button}
            title={t.a11y.button}
            aria-haspopup="dialog"
            className="outline-hc grid size-10 place-items-center rounded-full bg-peach sm:size-11 text-pine transition-colors duration-200 hover:bg-orange"
          >
            <Glyph name="eye" className="size-6" />
          </button>
          <button
            type="button"
            onClick={openMenu}
            aria-label={t.ui.openMenu}
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            className={`grid size-10 place-items-center sm:size-11 rounded-[1.3rem_1rem_1.4rem_0.9rem] bg-pine text-cream ${inline ? "nav:hidden" : ""}`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <path d="M4 7q4-3 8 0t8 0M4 13q4-3 8 0t8 0M4 19q4-3 8 0t8 0" />
            </svg>
          </button>
        </div>
      </div>

      <dialog
        ref={menuRef}
        aria-label={t.ui.menu}
        onClose={() => setMenuOpen(false)}
        onClick={(e) => e.target === e.currentTarget && closeMenu()}
        className="mt-2 mr-2 mb-auto ml-auto w-[min(21rem,calc(100vw-1rem))] max-w-none bg-transparent p-0 text-ink"
      >
        <div className="max-h-[calc(100svh-1rem)] overflow-y-auto rounded-[2.6rem_1.6rem_3.6rem_2.2rem/2rem_1.6rem_3rem_3.2rem] bg-cream p-4">
          <div className="flex items-center justify-between pl-3">
            <span className="font-display text-xl font-extrabold text-pine">{t.ui.menu}</span>
            <button type="button" onClick={closeMenu} aria-label={t.ui.closeMenu} className="grid size-11 place-items-center rounded-full bg-mint text-pine">
              <Glyph name="close" />
            </button>
          </div>
          <nav aria-label={t.ui.mainNav} className="mt-1">
            <ul>
              {SECTION_IDS.map((id, i) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={closeMenu}
                    aria-current={active === id ? "true" : undefined}
                    className={`flex min-h-12 items-center gap-3 rounded-[1.6rem_1.1rem_1.7rem_1rem] px-3 text-[1.05rem] font-bold text-pine ${active === id ? "bg-mint" : "hover:bg-beige"}`}
                  >
                    <Deco name={MENU_ICONS[i]} className="size-7" />
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-3 grid gap-2">
            <OutLink href={CONTACTS.whatsapp} className="btn btn-orange">
              <WhatsAppGlyph /> {t.hero.enroll}
            </OutLink>
            <a href={CONTACTS.phoneHref} className="btn btn-line">
              <Glyph name="phone" /> {CONTACTS.phone}
            </a>
          </div>
        </div>
      </dialog>

      {panelOpen && <A11yPanel onClose={() => setPanelOpen(false)} />}
    </header>
  );
}
