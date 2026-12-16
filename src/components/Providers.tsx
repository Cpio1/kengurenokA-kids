"use client";

import { MotionConfig } from "framer-motion";
import { createContext, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import { DICT, type Dict } from "@/lib/i18n";
import { a11yStore, applyA11y, langStore, type A11y, type Lang } from "@/lib/prefs";

type Settings = {
  lang: Lang;
  t: Dict;
  setLang: (lang: Lang) => void;
  a11y: A11y;
  setA11y: (next: A11y) => void;
};

const SettingsContext = createContext<Settings | null>(null);

export function useSettings(): Settings {
  const value = useContext(SettingsContext);
  if (!value) throw new Error("useSettings нужен внутри <Providers>");
  return value;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(langStore.subscribe, langStore.get, langStore.server);
  const a11y = useSyncExternalStore(a11yStore.subscribe, a11yStore.get, a11yStore.server);

  useEffect(() => {
    if (lang !== langStore.get()) return; // ещё идёт гидратация
    const html = document.documentElement;
    html.lang = lang;
    delete html.dataset.langPending;

    // Next дописывает казахский <title> уже после гидратации — возвращаем выбранный язык
    const { title } = DICT[lang].meta;
    const sync = () => {
      if (document.title !== title) document.title = title;
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [lang]);

  useEffect(() => {
    if (a11y === a11yStore.get()) applyA11y(a11y);
  }, [a11y]);

  const value = useMemo<Settings>(
    () => ({ lang, t: DICT[lang], setLang: langStore.set, a11y, setA11y: a11yStore.set }),
    [lang, a11y],
  );

  return (
    <SettingsContext value={value}>
      <MotionConfig
        reducedMotion={a11y.on && a11y.noMotion ? "always" : "user"}
        transition={{ duration: 0.28, ease: [0.22, 0.8, 0.36, 1] }}
      >
        {children}
      </MotionConfig>
    </SettingsContext>
  );
}
