"use client";

import { motion } from "framer-motion";
import { useEffect, useId, useRef } from "react";
import { icon } from "@/lib/site";
import { useSettings } from "./Providers";

const PATHS = {
  phone: "M6.6 3.5 9 3l2 4.6-2 1.6a12 12 0 0 0 5.8 5.8l1.6-2 4.6 2-.5 2.4c-.3 1.5-1.6 2.6-3.1 2.5C10 19.400 4.600 14 4.100 6.600 4 5.100 5.100 3.800 6.600 3.500Z",
  eye: "M2 12s3.600-6.500 10-6.500S22 12 22 12s-3.600 6.500-10 6.500S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  close: "M6 6l12 12M18 6 6 18",
  left: "M15 5l-7 7 7 7",
  right: "M9 5l7 7-7 7",
  check: "M5 12.500l4.500 4.500L19 7.500",
  plus: "M12 5v14M5 12h14",
  play: "M8 5.500v13l11-6.500-11-6.500Z",
  route: "M6 20a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5ZM18 9a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5ZM8.500 17.500H15a3.500 3.500 0 0 0 0-7H9a3 3 0 0 1 0-6h6.500",
  pin: "M12 21s-7-6.200-7-11.500a7 7 0 0 1 14 0C19 14.800 12 21 12 21Zm0-9a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-14v5l3.500 2",
  instagram: "M8 3.500h8A4.500 4.500 0 0 1 20.500 8v8a4.500 4.500 0 0 1-4.500 4.500H8A4.500 4.500 0 0 1 3.500 16V8A4.500 4.500 0 0 1 8 3.500Zm4 12a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7Zm4.700-8.200v.01",
} as const;

export function Glyph({ name, className = "size-5" }: { name: keyof typeof PATHS; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={`shrink-0 ${className}`}>
      <path d={PATHS[name]} />
    </svg>
  );
}

export function WhatsAppGlyph({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" className={`shrink-0 ${className}`}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.150h-.01a8.230 8.230 0 0 1-4.190-1.150l-.3-.18-3.120.820.830-3.040-.2-.31a8.200 8.200 0 0 1-1.260-4.380c0-4.540 3.700-8.240 8.250-8.240 2.200 0 4.270.860 5.830 2.420a8.180 8.180 0 0 1 2.410 5.830c0 4.540-3.700 8.230-8.240 8.230Zm4.520-6.160c-.25-.12-1.470-.72-1.690-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.050-.39-1.990-1.230-.74-.66-1.230-1.470-1.380-1.720-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.340-.76-1.840-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.070s.89 2.400 1.010 2.560c.12.17 1.750 2.670 4.230 3.740.59.26 1.050.41 1.410.52.59.19 1.130.16 1.560.1.48-.07 1.470-.6 1.670-1.180.21-.58.21-1.070.14-1.180-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

/** Декоративная картинка: скрывается в версии для слабовидящих. */
export function Deco({ name, className = "" }: { name: string; className?: string }) {
  return (
    <img src={icon(name)} alt="" width={192} height={192} loading="lazy" decoding="async" className={`decor pointer-events-none select-none object-contain ${className}`} />
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  from = "up",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  from?: "up" | "left" | "right" | "pop";
}) {
  // Сдвиг меньше бокового отступа страницы, иначе телефон расширит её по горизонтали
  const start = { up: { y: 22 }, left: { x: -14 }, right: { x: 14 }, pop: { scale: 0.9 } }[from];
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, ...start }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.3, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Внешняя ссылка: новая вкладка + подсказка для скринридера. */
export function OutLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  const { t } = useSettings();
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> ({t.ui.newTab})</span>
    </a>
  );
}

/** Модальное окно на нативном <dialog>: фокус, Esc и затемнение даёт браузер. */
export function Modal({
  title,
  onClose,
  children,
  className = "",
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  const { t } = useSettings();
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={id}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="m-auto w-[min(34rem,calc(100vw-1.5rem))] max-w-none bg-transparent p-0 text-ink"
    >
      <div
        className={`relative max-h-[calc(100svh-1.5rem)] overflow-y-auto rounded-[3.2rem_1.8rem_3.4rem_1.6rem/2rem_3.2rem_1.8rem_3.2rem] bg-cream p-6 sm:p-8 ${className}`}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 id={id} className="pt-1.5 text-2xl font-extrabold text-pine sm:text-[1.75rem]">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.ui.close}
            className="grid size-11 shrink-0 place-items-center rounded-full bg-mint text-pine transition-transform duration-200 hover:rotate-90"
          >
            <Glyph name="close" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
