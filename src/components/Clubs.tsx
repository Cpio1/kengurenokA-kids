"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import type { ShapeName } from "@/lib/shapes";
import { CONTACTS } from "@/lib/site";
import { useSettings } from "./Providers";
import { Edge, Shape } from "./Shape";
import { Deco, Glyph, Modal, OutLink, Reveal, WhatsAppGlyph } from "./ui";

type ClubId = "gym" | "tkd" | "music";

const CLUBS: { id: ClubId; shape: ShapeName; color: string; icons: [string, string, string]; width: string; box: string; body: string; mobile: string | null }[] = [
  { id: "gym", shape: "drop", color: "text-peach", icons: ["ribbon", "soccer_ball", "butterfly"], width: "lg:w-[30.5%] lg:max-w-[23.5rem]", box: "lg:h-[30rem] lg:mt-2", body: "lg:pt-[8.5rem] lg:px-11", mobile: "rounded-[8rem_1.2rem_5rem_2rem/6rem_1.2rem_4.2rem_2rem]" },
  { id: "tkd", shape: "sun", color: "text-orange", icons: ["martial_arts_uniform", "star", "glowing_star"], width: "lg:w-[36.5%] lg:max-w-[28rem]", box: "lg:h-[28.5rem] lg:mt-9", body: "lg:pt-[4.2rem] lg:px-14", mobile: null },
  { id: "music", shape: "cloud", color: "text-mint", icons: ["drum", "musical_notes", "trumpet"], width: "lg:w-[33%] lg:max-w-[25.5rem]", box: "lg:h-[27rem] lg:mt-0", body: "lg:pt-[7.2rem] lg:px-10", mobile: "rounded-[3rem_9rem_2.4rem_4.5rem/3rem_7rem_2.4rem_4rem]" },
];

export function Clubs() {
  const { t } = useSettings();
  const [open, setOpen] = useState<ClubId | null>(null);
  const opened = CLUBS.find((c) => c.id === open);

  return (
    <section id="clubs" aria-labelledby="clubs-title" className="section bg-pine">
      <Edge name="drips" className="text-pine" />
      <div className="wrap">
        <Reveal className="text-center">
          <h2 id="clubs-title" className="title text-cream!">{t.clubs.title}</h2>
          <p className="mx-auto mt-2 max-w-[44rem] leading-snug font-semibold text-mint lg:text-[1.15rem]">{t.clubs.lead}</p>
        </Reveal>

        <ul className="mt-5 grid gap-3.5 sm:mx-auto sm:max-w-[34rem] lg:mt-3 lg:flex lg:max-w-none lg:items-start lg:justify-center lg:gap-0">
          {CLUBS.map((club, i) => {
            const text = t.clubs.items[club.id];
            return (
              <li key={club.id} className={club.width}>
                <Reveal from="pop" delay={i * 0.07}>
                  <motion.button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => setOpen(club.id)}
                    whileHover={{ y: -8, rotate: [0, -2, 2][i] }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.2 }}
                    className={`relative flex w-full items-center gap-4 text-left text-ink focus-visible:outline-orange lg:block lg:p-0 lg:text-center ${club.mobile ? "p-5 pl-6" : "px-8 py-7"} ${club.box}`}
                  >
                    {club.mobile && <span aria-hidden="true" className={`outline-hc absolute inset-0 bg-current lg:hidden ${club.mobile} ${club.color}`} />}
                    <Shape name={club.shape} className={`${club.mobile ? "hidden lg:block" : ""} ${club.color}`} />
                    <span className="decor relative w-20 shrink-0 lg:absolute lg:inset-0 lg:w-auto">
                      <Deco
                        name={club.icons[0]}
                        className={`w-20 lg:absolute lg:left-1/2 lg:w-[7.4rem] lg:-translate-x-1/2 ${["lg:top-[7.2rem]", "lg:top-[3.6rem]", "lg:top-[4.2rem]"][i]}`}
                      />
                      <Deco name={club.icons[1]} className={`hidden lg:absolute lg:block lg:w-[3.4rem] ${["lg:top-[10.5rem] lg:right-[4rem]", "lg:top-[6.6rem] lg:left-[5rem]", "lg:top-[7.6rem] lg:right-[4.6rem]"][i]}`} />
                      <Deco name={club.icons[2]} className={`hidden lg:absolute lg:block lg:w-[3.2rem] ${["lg:top-[11rem] lg:left-[4rem]", "lg:top-[5.8rem] lg:right-[5.4rem]", "lg:top-[8.6rem] lg:left-[4.8rem]"][i]}`} />
                    </span>
                    <span className={`relative block ${club.body}`}>
                      <span className={`block font-display text-[1.5rem] leading-tight font-extrabold lg:text-[1.9rem] ${["lg:mt-[6.4rem]", "lg:mt-[6.6rem]", "lg:mt-[4.6rem]"][i]}`}>{text.title}</span>
                      <span className="mt-1 block leading-snug font-semibold lg:text-[1.08rem]">{text.text}</span>
                      <span className="mt-2 inline-flex items-center gap-1.5 font-extrabold lg:mt-3">
                        <span className="grid size-7 place-items-center rounded-full bg-pine text-cream">
                          <Glyph name="plus" className="size-4" />
                        </span>
                        {t.ui.more}
                      </span>
                    </span>
                  </motion.button>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>

      {opened && (
        <Modal title={t.clubs.items[opened.id].title} onClose={() => setOpen(null)}>
          <div className="flex items-start gap-4">
            <Deco name={opened.icons[0]} className="w-20 shrink-0 sm:w-28" />
            <p className="text-[1.05rem] leading-snug">{t.clubs.items[opened.id].about}</p>
          </div>
          <h3 className="mt-4 text-lg font-extrabold text-moss">{t.clubs.helps}</h3>
          <ul className="mt-2 flex flex-wrap gap-2">
            {t.clubs.items[opened.id].points.map((point) => (
              <li key={point} className="outline-hc rounded-[1.4rem_1rem_1.500rem_0.8rem] bg-mint px-4 py-2 font-bold">{point}</li>
            ))}
          </ul>
          <p className="mt-4 leading-snug">{t.clubs.note}</p>
          <OutLink href={CONTACTS.whatsapp} className="btn btn-orange mt-4 w-full sm:w-auto">
            <WhatsAppGlyph /> {t.clubs.ask}
          </OutLink>
        </Modal>
      )}
    </section>
  );
}
