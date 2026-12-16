"use client";

import type { ShapeName } from "@/lib/shapes";
import { asset } from "@/lib/site";
import { useSettings } from "./Providers";
import { Edge, Shape } from "./Shape";
import { Deco, Reveal } from "./ui";

/** Пять направлений «выглядывают» из кармашка: у каждого своя форма, размер и наклон. */
const ITEMS: { shape: ShapeName; color: string; icon: string; box: string; mobile: string }[] = [
  { shape: "pebble", color: "text-mint", icon: "seedling", box: "mr-5 sm:mr-0 lg:mx-0 lg:-rotate-1 lg:px-9 lg:py-7", mobile: "rounded-[4rem_1rem_4rem_1rem]" },
  { shape: "cloud", color: "text-peach", icon: "hugging_face", box: "ml-5 sm:ml-0 lg:mx-0 lg:mt-5 lg:px-9 lg:pt-12 lg:pb-5", mobile: "rounded-[3.4rem_5rem_1.2rem_1.6rem/2.6rem_3.6rem_1.2rem_1.6rem]" },
  { shape: "bean", color: "text-cream", icon: "artist_palette", box: "mr-8 sm:mr-0 lg:mx-0 lg:px-2 lg:py-9", mobile: "rounded-full" },
  { shape: "blob", color: "text-orange", icon: "soccer_ball", box: "ml-8 sm:ml-0 lg:mx-0 lg:mt-4 lg:px-5 lg:py-6", mobile: "rounded-[1rem_4rem_1rem_4rem]" },
  { shape: "scallop", color: "text-cream", icon: "backpack", box: "mx-3 sm:mx-0 lg:mx-0 lg:mt-1 lg:px-4 lg:py-9", mobile: "rounded-[2rem_2rem_4rem_4rem/1.4rem_1.4rem_3.4rem_3.4rem]" },
];

export function About() {
  const { t } = useSettings();
  return (
    <section id="about" aria-labelledby="about-title" className="section bg-cream">
      <Edge name="hills" className="text-cream" />
      <div className="wrap grid items-center gap-6 lg:grid-cols-[minmax(0,27rem)_minmax(0,1fr)] lg:gap-12">
        <Reveal from="left" className="relative">
          <div className="flex items-start justify-between gap-2 lg:block">
            <div>
              <h2 id="about-title" className="title">{t.about.title}</h2>
              <p className="mt-2 text-[1.05rem] leading-snug font-semibold lg:mt-4 lg:text-[1.3rem]">{t.about.lead}</p>
            </div>
            <img src={asset("/illustrations/mama.svg")} alt="" width={743} height={989} loading="lazy" className="decor h-36 w-auto shrink-0 lg:hidden" />
          </div>
          <div className="relative mt-6 hidden h-[21rem] lg:block">
            <Shape name="blob" className="decor left-4! h-[19rem]! w-[21rem]! text-mint" />
            <img src={asset("/illustrations/mama.svg")} alt={t.about.art} width={743} height={989} loading="lazy" className="decor relative ml-14 h-full w-auto" />
            <Deco name="herb" className="sway absolute bottom-0 left-0 w-[4.5rem]" />
            <Deco name="leaf_fluttering_in_wind" className="drift absolute top-2 right-6 w-[4rem]" />
          </div>
        </Reveal>

        <div className="relative">
          <p className="mb-3 max-w-[40rem] font-bold text-moss lg:mb-4 lg:text-[1.1rem]">{t.about.sub}</p>
          <div className="relative lg:px-6 lg:pt-6 lg:pb-14">
            {/* Кармашек */}
            <Shape name="pouch" className="decor top-[34%]! hidden h-[66%]! text-mint lg:block" />
            <svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true" className="decor absolute top-[36.5%] left-0 hidden h-[6%] w-full lg:block">
              <path d="M2 2Q20 9 50 9T98 2" fill="none" stroke="var(--color-leaf)" strokeWidth="3" strokeDasharray="10 9" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
            <ul className="relative grid gap-2.5 sm:grid-cols-2 lg:grid-cols-14 lg:gap-x-2 lg:gap-y-2">
              {ITEMS.map((item, i) => (
                <li key={item.shape} className={i < 2 ? "lg:col-span-7" : i === 4 ? "sm:col-span-2 lg:col-span-6" : "lg:col-span-4"}>
                  <Reveal from="pop" delay={i * 0.05} className={`relative flex items-center gap-3 px-6 py-3 lg:block lg:text-center ${item.box}`}>
                    <Shape name={item.shape} className={`hidden lg:block ${item.color}`} />
                    <span aria-hidden="true" className={`outline-hc absolute inset-0 bg-current lg:hidden ${item.mobile} ${item.color === "text-cream" ? "text-beige" : item.color}`} />
                    <Deco name={item.icon} className="relative w-11 shrink-0 lg:mx-auto lg:w-[3.4rem]" />
                    <div className="relative">
                      <h3 className={`text-[1.08rem] font-extrabold text-ink lg:mt-1 ${i < 2 ? "lg:text-[1.2rem]" : "lg:text-[1.02rem]"}`}>{t.about.items[i][0]}</h3>
                      <p className="mt-0.5 mx-auto text-[0.95rem] leading-snug lg:mt-1 lg:max-w-[13rem] lg:text-[1rem]">{t.about.items[i][1]}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
