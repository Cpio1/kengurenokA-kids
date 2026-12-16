"use client";

import { motion } from "framer-motion";
import type { ShapeName } from "@/lib/shapes";
import { asset, CONTACTS } from "@/lib/site";
import { useSettings } from "./Providers";
import { Shape } from "./Shape";
import { Deco, OutLink, WhatsAppGlyph } from "./ui";

/** Факты «подрастают» от первого прыжка к последнему: маленькие шаги — большое будущее. */
const FACTS: { shape: ShapeName; color: string; place: string; value: string }[] = [
  {
    shape: "flower",
    color: "text-orange",
    place: "bottom-0 left-0 size-[5.9rem] lg:bottom-[10.5rem] lg:left-[0.4rem] lg:size-[7.8rem]",
    value: "text-2xl lg:text-[2.1rem]",
  },
  {
    shape: "drop",
    color: "text-cream",
    place: "top-0 left-1 size-[6.2rem] pt-4 lg:top-[6rem] lg:left-[4.6rem] lg:size-[8.6rem] lg:pt-5",
    value: "text-xl lg:text-[1.9rem]",
  },
  {
    shape: "cloud",
    color: "text-mint",
    place: "top-0 right-0 h-[5.6rem] w-[7.2rem] pt-3 lg:top-0 lg:right-auto lg:left-[14.6rem] lg:h-[8.4rem] lg:w-[12rem]",
    value: "text-[1.05rem] lg:text-[1.6rem]",
  },
  {
    shape: "sun",
    color: "text-cream",
    place: "-right-1 bottom-0 size-[7.2rem] lg:top-[2.2rem] lg:right-[-1.2rem] lg:bottom-auto lg:size-[12.4rem]",
    value: "text-[1.02rem] lg:text-[1.55rem]",
  },
];

export function Hero() {
  const { t } = useSettings();
  return (
    <section id="top" aria-labelledby="hero-title" className="section pt-5! pb-12! lg:justify-end! lg:pt-3! lg:pb-[3.4rem]!">
      {/* Холмы */}
      <svg viewBox="0 0 1440 240" preserveAspectRatio="none" aria-hidden="true" className="decor absolute inset-x-0 bottom-0 h-28 w-full lg:h-[12.5rem]">
        <path d="M0 130C220 40 420 60 640 120C860 180 1120 40 1440 90V240H0Z" fill="var(--color-mint)" />
        <path d="M0 215C260 190 480 200 700 168C900 138 1160 96 1440 168V240H0Z" fill="var(--color-leaf)" />
      </svg>

      <div className="wrap grid items-center gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,40rem)] lg:gap-10">
        <div className="relative z-10 text-center lg:pb-[8.5rem] lg:text-left">
          <h1 id="hero-title">
            <span className="block text-[clamp(2.2rem,11.4vw,3.6rem)] leading-none font-extrabold whitespace-nowrap text-pine lg:text-[4.9rem]">
              Кенгуренок-А
            </span>
            <span className="mt-3 block text-moss lg:mt-5">
              <span className="block text-[1.2rem] font-bold lg:text-[1.75rem]">{t.hero.small}</span>
              <span className="block text-[clamp(1.8rem,8.6vw,2.4rem)] font-extrabold lg:text-[3.5rem]">{t.hero.big}</span>
            </span>
          </h1>
          <p className="mx-auto mt-3 max-w-[27rem] text-[1.05rem] leading-snug font-semibold lg:mx-0 lg:mt-5 lg:text-[1.3rem]">{t.hero.lead}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2.5 lg:mt-7 lg:justify-start lg:gap-3">
            <OutLink href={CONTACTS.whatsapp} className="btn btn-orange lg:min-h-[3.6rem] lg:px-7 lg:text-lg">
              <WhatsAppGlyph /> {t.hero.enroll}
            </OutLink>
            <a href="#about" className="btn btn-line lg:min-h-[3.6rem] lg:px-7 lg:text-lg">
              {t.hero.more}
            </a>
          </div>
        </div>

        <div className="hero-stage relative mx-auto h-[15.5rem] w-full max-w-[25rem] lg:h-[35rem] lg:max-w-none">
          <Deco name="cloud" className="drift absolute top-[16.5rem] right-[-0.5rem] hidden w-[4.6rem] lg:block" />
          {/* Траектория прыжков */}
          <svg viewBox="0 0 640 560" aria-hidden="true" className="decor absolute inset-0 hidden h-full w-full lg:block">
            <path
              d="M60 258Q34 222 84 218M170 112Q184 52 238 66M428 52Q446 26 466 70"
              fill="none"
              stroke="var(--color-orange)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray="1 13"
            />
          </svg>

          <img
            src={asset("/illustrations/joey.svg")}
            alt={t.hero.art}
            width={723}
            height={684}
            fetchPriority="high"
            className="decor hero-joey hop absolute bottom-0 left-1/2 -ml-[5rem] h-[8.6rem] xs:h-[9.2rem] w-auto lg:bottom-[0.5rem] lg:left-[10rem] lg:ml-0 lg:h-[22.5rem]"
          />

          <ul className="hero-facts" aria-label={t.hero.factsLabel}>
            {FACTS.map((fact, i) => (
              <motion.li
                key={fact.shape}
                data-reveal
                initial={{ opacity: 0, y: 18, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.1 + i * 0.09 }}
                className={`absolute grid place-content-center text-center ${fact.place}`}
              >
                <Shape name={fact.shape} className={fact.color} />
                <span className={`relative font-display leading-none font-extrabold whitespace-nowrap text-ink ${fact.value}`}>{t.hero.facts[i][0]}</span>
                <span className="relative mt-0.5 text-[0.82rem] leading-none font-bold text-ink lg:mt-1 lg:text-[1.05rem]">{t.hero.facts[i][1]}</span>
              </motion.li>
            ))}
          </ul>

          <Deco name="tulip" className="sway absolute right-[5.5rem] bottom-[1rem] hidden w-[4rem] lg:block" />
          <Deco name="blossom" className="sway absolute right-[1.2rem] bottom-[2.6rem] hidden w-[4.6rem] lg:block" />
          <Deco name="butterfly" className="drift absolute right-[4.5rem] bottom-[8.5rem] hidden w-[3rem] lg:block" />
        </div>
      </div>
    </section>
  );
}
