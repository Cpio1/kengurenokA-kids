"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { CONTACTS } from "@/lib/site";
import { useSettings } from "./Providers";
import { Shape } from "./Shape";
import { WhatsAppGlyph } from "./ui";

/** Прячется в «Контактах»: там уже есть крупная кнопка WhatsApp. */
export function FloatingWhatsApp() {
  const { t } = useSettings();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const target = document.getElementById("contacts");
    if (!target) return;
    const observer = new IntersectionObserver(([e]) => setHidden(e.isIntersecting), { rootMargin: "0px 0px -35% 0px" });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.a
          href={CONTACTS.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t.ui.whatsapp} (${t.ui.newTab})`}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.7 }}
          whileHover={{ rotate: 12 }}
          className="fixed right-[max(0.75rem,env(safe-area-inset-right))] bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 grid size-[3.6rem] place-items-center rounded-full text-cream drop-shadow-[0_4px_8px_rgb(38_56_42/0.35)] lg:size-16"
        >
          <Shape name="scallop" className="text-moss" />
          <WhatsAppGlyph className="relative size-8" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
