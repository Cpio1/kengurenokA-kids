"use client";

import { MENU_FILE } from "@/lib/menu";
import { asset, CONTACTS } from "@/lib/site";
import { useSettings } from "./Providers";
import { Edge, Shape } from "./Shape";
import { Deco, OutLink, Reveal } from "./ui";

/** Пять приёмов пищи — пять угощений вокруг тарелки. */
const TREATS = [
  { icon: "red_apple", place: "-top-[9%] left-[36%]" },
  { icon: "carrot", place: "top-[16%] -right-[8%]" },
  { icon: "broccoli", place: "right-[4%] -bottom-[6%]" },
  { icon: "pear", place: "-bottom-[6%] left-[5%]" },
  { icon: "strawberry", place: "top-[16%] -left-[8%]" },
];

export function Groups() {
  const { t } = useSettings();
  const menuHref = MENU_FILE ? (MENU_FILE.startsWith("/") ? asset(MENU_FILE) : MENU_FILE) : CONTACTS.whatsapp;

  return (
    <section id="groups" aria-labelledby="groups-title" className="section bg-mint">
      <Edge name="bushes" className="text-mint" />
      <Deco name="deciduous_tree" className="absolute bottom-2 left-[1%] hidden w-[6rem] 2xl:block" />
      <div className="wrap">
        <Reveal className="text-center">
          <h2 id="groups-title" className="title">{t.groups.title}</h2>
        </Reveal>

        <div className="mt-5 grid items-center gap-5 md:grid-cols-2 lg:mt-7 lg:gap-14">
          {/* Группы: три домика-арки, кенгурята подрастают */}
          <Reveal from="left" className="min-w-0">
            <div aria-hidden="true" className="decor mx-auto flex h-[8rem] max-w-[34rem] items-end justify-center gap-2 lg:h-[15.5rem] lg:gap-4">
              {(
                [
                  ["h-[62%]", "bg-peach", "h-[46%] max-w-[50%]"],
                  ["h-[80%]", "bg-cream", "h-[52%] max-w-[70%]"],
                  ["h-full", "bg-orange", "h-[56%] max-w-[92%]"],
                ] as const
              ).map(([height, color, joey], i) => (
                <div key={i} className={`relative flex min-w-0 flex-1 items-end justify-center rounded-t-full rounded-b-[1.4rem] pb-[6%] ${height} ${color}`}>
                  <img src={asset("/illustrations/joey.svg")} alt="" width={723} height={684} loading="lazy" className={`w-auto object-contain object-bottom ${joey}`} />
                </div>
              ))}
            </div>
            <div role="img" aria-label={t.groups.ageLabel} className="mx-auto mt-2 flex max-w-[34rem] items-center gap-3 font-display text-lg font-extrabold text-pine lg:text-[1.5rem]">
              <span>{t.groups.ageFrom}</span>
              <svg viewBox="0 0 300 24" preserveAspectRatio="none" className="h-5 min-w-0 flex-1" aria-hidden="true">
                <path d="M4 20Q18 8 32 20Q54 4 76 20Q106 0 136 20Q174 -4 212 20Q254 -8 296 20" fill="none" stroke="var(--color-leaf)" strokeWidth="4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </svg>
              <span>{t.groups.ageTo}</span>
            </div>
            <div className="mx-auto mt-3 max-w-[34rem]">
              <h3 className="text-2xl font-extrabold text-pine lg:text-[2rem]">{t.groups.groupsTitle}</h3>
              <p className="mt-1 text-[1.05rem] leading-snug font-semibold lg:text-[1.15rem]">{t.groups.groupsText}</p>
              <p className="mt-1.5 leading-snug">{t.groups.groupsNote}</p>
              <OutLink href={CONTACTS.whatsapp} className="btn btn-pine btn-sm mt-3">{t.groups.ask}</OutLink>
            </div>
          </Reveal>

          {/* Питание: тарелка на скатерти-пятне */}
          <Reveal from="right" className="relative min-w-0 px-3 py-5 lg:px-10 lg:py-8">
            <Shape name="blob" className="text-beige" />
            <div className="relative mx-auto flex max-w-[24rem] items-center justify-center gap-5 pt-3 md:gap-3 lg:gap-5 lg:pl-6">
              <div className="relative size-[10rem] shrink-0 lg:size-[15rem]">
                <div className="outline-hc grid size-full place-content-center rounded-full bg-cream text-center shadow-[inset_0_0_0_0.9rem_var(--color-cream),inset_0_0_0_1.1rem_var(--color-peach)]">
                  <span className="font-display text-[4.2rem] leading-[0.85] font-extrabold text-pine lg:text-[6.8rem]">{t.groups.foodNumber}</span>
                  <span className="font-display text-xl font-extrabold text-moss lg:text-[1.7rem]">{t.groups.foodTimes}</span>
                </div>
                {TREATS.map((treat) => (
                  <Deco key={treat.icon} name={treat.icon} className={`absolute w-[27%] ${treat.place}`} />
                ))}
              </div>
              <Deco name="fork_and_knife" className="w-14 shrink-0 lg:w-[4.6rem]" />
            </div>
            <div className="relative mx-auto mt-5 max-w-[25rem] px-3 pb-2 text-center lg:mt-7">
              <h3 className="text-2xl font-extrabold text-pine lg:text-[1.9rem]">{t.groups.foodTitle}</h3>
              <p className="mt-1 leading-snug font-semibold lg:text-[1.1rem]">{t.groups.foodText}</p>
              {!MENU_FILE && <p className="mt-0.5 leading-snug">{t.groups.menuSoon}</p>}
              <OutLink href={menuHref} className="btn btn-orange btn-sm mt-3">{MENU_FILE ? t.groups.menuOpen : t.groups.menuAsk}</OutLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
