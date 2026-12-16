"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";
import type { GalleryItem } from "@/lib/gallery";
import { asset } from "@/lib/site";
import { useSettings } from "./Providers";
import { Glyph } from "./ui";

export function Lightbox({
  items,
  index,
  onIndex,
  onClose,
  label,
}: {
  items: GalleryItem[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
  label: (item: GalleryItem, i: number) => string;
}) {
  const { t } = useSettings();
  const ref = useRef<HTMLDialogElement>(null);
  const item = items[index];
  const many = items.length > 1;

  const go = useCallback((dir: number) => onIndex((index + dir + items.length) % items.length), [index, items.length, onIndex]);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    return () => dialog?.close();
  }, []);

  const round = "grid size-12 place-items-center rounded-full bg-cream text-pine focus-visible:outline-orange";

  return (
    <dialog
      ref={ref}
      aria-label={t.gallery.viewer}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onKeyDown={(e) => {
        if (!many || (e.target as HTMLElement).tagName === "VIDEO") return;
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-ink p-0 text-cream"
    >
      <div className="grid h-full grid-rows-[auto_minmax(0,1fr)_auto]">
        <div className="flex items-center justify-between gap-3 p-3">
          <p aria-live="polite" className="pl-2 font-bold text-white">
            {index + 1} / {items.length}
            <span className="ml-3 font-semibold">{label(item, index)}</span>
          </p>
          <button type="button" onClick={onClose} aria-label={t.ui.close} className={round}>
            <Glyph name="close" />
          </button>
        </div>

        <div className="relative min-h-0" onClick={(e) => e.target === e.currentTarget && onClose()}>
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div
              key={item.full}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              drag={many && item.type === "image" ? "x" : false}
              dragSnapToOrigin
              dragElastic={0.5}
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60 || info.velocity.x < -400) go(1);
                else if (info.offset.x > 60 || info.velocity.x > 400) go(-1);
              }}
              className="absolute inset-0 flex touch-pan-y items-center justify-center px-3 sm:px-20"
            >
              {item.type === "video" ? (
                <video src={asset(item.full)} poster={item.thumb ? asset(item.thumb) : undefined} controls playsInline preload="metadata" className="max-h-full max-w-full rounded-[1.5rem]" />
              ) : (
                <img src={asset(item.full)} alt={label(item, index)} width={item.width} height={item.height} draggable={false} className="h-auto max-h-full w-auto max-w-full rounded-[1.5rem] object-contain" />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {many && (
          <div className="flex justify-center gap-4 p-3 sm:contents">
            <button type="button" onClick={() => go(-1)} aria-label={t.ui.prev} className={`${round} sm:absolute sm:top-1/2 sm:left-4`}>
              <Glyph name="left" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label={t.ui.next} className={`${round} sm:absolute sm:top-1/2 sm:right-4`}>
              <Glyph name="right" />
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
