/** Маленькое хранилище поверх localStorage. Язык и доступность меняет только пользователь. */
export type Lang = "kk" | "ru";
export type A11y = { on: boolean; size: 0 | 1 | 2; contrast: boolean; hideImages: boolean; noMotion: boolean };

export const DEFAULT_LANG: Lang = "kk";
export const A11Y_OFF: A11y = { on: false, size: 0, contrast: false, hideImages: false, noMotion: false };
export const A11Y_PRESET: A11y = { on: true, size: 1, contrast: true, hideImages: true, noMotion: true };

export const LANG_KEY = "kengurenok:lang";
export const A11Y_KEY = "kengurenok:a11y";

function createStore<T>(key: string, fallback: T, parse: (raw: string) => T, print: (v: T) => string) {
  let value: T | undefined;
  const listeners = new Set<() => void>();
  return {
    get(): T {
      if (value === undefined) {
        try {
          const raw = localStorage.getItem(key);
          value = raw ? parse(raw) : fallback;
        } catch {
          value = fallback;
        }
      }
      return value;
    },
    server: () => fallback,
    set(next: T) {
      value = next;
      try {
        localStorage.setItem(key, print(next));
      } catch {
        /* приватный режим: настройка живёт до закрытия вкладки */
      }
      listeners.forEach((l) => l());
    },
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => void listeners.delete(listener);
    },
  };
}

export const langStore = createStore<Lang>(LANG_KEY, DEFAULT_LANG, (r) => (r === "ru" ? "ru" : "kk"), (v) => v);
export const a11yStore = createStore<A11y>(
  A11Y_KEY,
  A11Y_OFF,
  (r) => ({ ...A11Y_OFF, ...JSON.parse(r) }),
  (v) => JSON.stringify(v),
);

export function applyA11y(s: A11y) {
  const d = document.documentElement.dataset;
  const flag = (name: string, on: boolean) => (on ? (d[name] = "") : delete d[name]);
  flag("a11y", s.on);
  flag("contrast", s.on && s.contrast);
  flag("noimg", s.on && s.hideImages);
  flag("nomotion", s.on && s.noMotion);
  if (s.on) d.size = String(s.size);
  else delete d.size;
}

/** Выполняется до первой отрисовки, чтобы сохранённые настройки не «мигали». */
export const BOOT_SCRIPT = `(function(){var h=document.documentElement,d=h.dataset;try{if(localStorage.getItem("${LANG_KEY}")==="ru"){h.lang="ru";d.langPending=""}var s=JSON.parse(localStorage.getItem("${A11Y_KEY}")||"null");if(s&&s.on){d.a11y="";d.size=String(s.size||0);if(s.contrast)d.contrast="";if(s.hideImages)d.noimg="";if(s.noMotion)d.nomotion=""}}catch(e){}})()`;
