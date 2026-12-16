"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import type { ShapeName } from "@/lib/shapes";
import { CONTACTS } from "@/lib/site";
import { useSettings } from "./Providers";
import { Edge, Shape } from "./Shape";
import { Deco, Glyph, Modal, OutLink, Reveal, WhatsAppGlyph } from "./ui";

const TABS = ["adapt", "home", "rules"] as const;
type Tab = (typeof TABS)[number];
const TAB_ICONS: Record<Tab, string> = { adapt: "teddy_bear", home: "house_with_garden", rules: "paw_prints" };

export function ParentsSection() {
  const { t } = useSettings();
  const [tab, setTab] = useState<Tab>("adapt");
  const [dialog, setDialog] = useState<"enroll" | "bring" | "faq" | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const onTabKey = (e: React.KeyboardEvent) => {
    const i = TABS.indexOf(tab);
    const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: TABS.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const id = TABS[(next + TABS.length) % TABS.length];
    setTab(id);
    tabRefs.current[id]?.focus();
  };

  return (
    <section id="parents" aria-labelledby="parents-title" className="section bg-cream">
      <Edge name="scallops" className="text-cream" />
      <div className="wrap">
        <Reveal className="text-center lg:flex lg:items-center lg:justify-center lg:gap-4">
          <Deco name="sunflower" className="sway hidden w-[4rem] lg:block" />
          <div>
            <h2 id="parents-title" className="title">{t.parents.title}</h2>
            <p className="mt-1 leading-snug font-semibold lg:text-[1.1rem]">{t.parents.lead}</p>
          </div>
          <Deco name="honeybee" className="drift hidden w-[3.2rem] lg:block" />
        </Reveal>

        <div role="tablist" aria-label={t.parents.tabsLabel} onKeyDown={onTabKey} className="mx-auto mt-4 grid max-w-[70rem] gap-1.5 sm:grid-cols-3 lg:gap-3">
          {TABS.map((id) => (
            <button
              key={id}
              ref={(el) => void (tabRefs.current[id] = el)}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={tab === id}
              aria-controls={`panel-${id}`}
              tabIndex={tab === id ? 0 : -1}
              onClick={() => setTab(id)}
              className="outline-hc relative flex min-h-12 items-center justify-center gap-2.5 rounded-[2rem_1.4rem_2.200rem_1.200rem/1.500rem_2rem_1.300rem_1.900rem] bg-beige px-4 py-1.5 leading-tight font-extrabold text-ink"
            >
              {tab === id && (
                <motion.span layoutId="parents-tab" className="absolute inset-0 rounded-[1.4rem_2.200rem_1.400rem_2.200rem/2rem_1.500rem_2rem_1.500rem] bg-orange" />
              )}
              <Deco name={TAB_ICONS[id]} className="relative w-8" />
              <span className="relative">{t.parents.tabs[id]}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            role="tabpanel"
            id={`panel-${tab}`}
            aria-labelledby={`tab-${tab}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
            className="mt-4 grid items-center lg:mt-5 lg:min-h-[25.5rem]"
          >
            {tab === "adapt" && <Adaptation />}
            {tab === "home" && <LeaveAtHome />}
            {tab === "rules" && <DailyRules />}
          </motion.div>
        </AnimatePresence>

        <div className="a11y-stack mt-4 grid grid-cols-2 items-stretch justify-center gap-2 sm:flex sm:flex-wrap sm:items-center lg:mt-5">
          <span className="col-span-2 w-full text-center font-display text-lg font-extrabold text-moss lg:mr-2 lg:w-auto">{t.parents.moreLabel}:</span>
          {(["enroll", "bring", "faq"] as const).map((id) => (
            <button key={id} type="button" aria-haspopup="dialog" onClick={() => setDialog(id)} className="btn btn-line btn-sm">
              {t.parents[id].short}
            </button>
          ))}
          <OutLink href={CONTACTS.whatsapp} className="btn btn-pine btn-sm">
            <WhatsAppGlyph /> {t.parents.admin}
          </OutLink>
        </div>
      </div>

      {dialog && <InfoDialog id={dialog} onClose={() => setDialog(null)} />}
    </section>
  );
}

/** Один и тот же путь: за один, три или шесть прыжков. */
const HOPS = ["M6 40Q100 -34 194 40", "M6 40Q37 -8 68 40Q100 -8 131 40Q163 -8 194 40", `M6 40${"q15.7 -34 31.3 0".repeat(6)}`];
const HOP_BOX = [
  { shape: "pebble", color: "text-mint" },
  { shape: "bean", color: "text-peach" },
  { shape: "blob", color: "text-beige" },
] as const;

function Adaptation() {
  const { t } = useSettings();
  const a = t.parents.adapt;
  const [type, setType] = useState(0);
  const [topic, setTopic] = useState<number | null>(0);
  const current = a.types[type];

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,1fr)] lg:gap-10">
      <div>
        <h3 className="text-xl font-extrabold text-pine lg:text-[1.5rem]">{a.choose}</h3>
        <p className="mt-1 leading-snug">{a.chooseText}</p>
        <div role="group" aria-label={a.choose} className="a11y-stack mt-3 grid grid-cols-3 gap-1.5 lg:gap-3">
          {a.types.map((item, i) => (
            <button
              key={item.title}
              type="button"
              aria-pressed={type === i}
              aria-controls="adapt-details"
              onClick={() => setType(i)}
              className={`relative flex flex-col items-center justify-center px-1.5 pt-3 pb-4 text-center transition-transform duration-200 lg:px-5 lg:py-5 ${type === i ? "-translate-y-1" : "opacity-90 hover:-translate-y-0.5"}`}
            >
              <Shape name={HOP_BOX[i].shape} className={`transition-colors duration-200 ${type === i ? "text-orange" : HOP_BOX[i].color}`} />
              <svg viewBox="0 0 200 46" aria-hidden="true" className="relative h-7 w-[76%] text-pine lg:h-9">
                <path d={HOPS[i]} fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeDasharray="1 10" />
              </svg>
              <span className="relative mt-1 text-[0.95rem] leading-tight font-extrabold text-ink lg:text-[1.08rem]">{item.title}</span>
              <span className="relative mt-0.5 hidden text-[0.95rem] leading-tight text-ink lg:block">{item.hops}</span>
            </button>
          ))}
        </div>
        <div id="adapt-details" aria-live="polite" className="mt-3 border-l-4 border-dotted border-orange pl-4">
          <motion.div key={type} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.18 }}>
            <p className="leading-snug font-semibold">{current.text}</p>
            <p className="mt-2 font-extrabold text-moss">{a.help}:</p>
            <ul className="mt-1 grid gap-1">
              {current.tips.map((tip) => (
                <li key={tip} className="flex gap-2 leading-snug">
                  <Glyph name="check" className="mt-0.5 size-5 text-leaf" />
                  {tip}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      <ul className="grid gap-1.5">
        {a.topics.map(([question, answer], i) => {
          const open = topic === i;
          return (
            <li key={question} className={`outline-hc rounded-[1.8rem_1.300rem_2rem_1.100rem/1.500rem_1.800rem_1.300rem_1.700rem] transition-colors duration-200 ${open ? "bg-mint" : "bg-beige"}`}>
              <h4>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`topic-${i}`}
                  onClick={() => setTopic(open ? null : i)}
                  className="flex min-h-11 w-full items-center justify-between gap-3 px-5 py-2 text-left leading-tight font-extrabold"
                >
                  {question}
                  <span className={`grid size-7 shrink-0 place-items-center rounded-full bg-cream text-pine transition-transform duration-200 ${open ? "rotate-45" : ""}`}>
                    <Glyph name="plus" className="size-4" />
                  </span>
                </button>
              </h4>
              {/* 0fr→1fr: плавная высота без измерений */}
              <div id={`topic-${i}`} className={`grid transition-[grid-template-rows,visibility] duration-250 ease-out ${open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}>
                <div className="min-h-0 overflow-hidden">
                  <p className="px-5 pb-3 leading-snug">{answer}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const HOME_ICONS: { icon: string; shape: ShapeName; color: string }[] = [
  { icon: "gem_stone", shape: "flower", color: "text-peach" },
  { icon: "puzzle_piece", shape: "drop", color: "text-mint" },
  { icon: "scissors", shape: "sun", color: "text-beige" },
  { icon: "pill", shape: "cloud", color: "text-mint" },
  { icon: "mobile_phone", shape: "star", color: "text-peach" },
  { icon: "candy", shape: "leaf", color: "text-mint" },
];

function LeaveAtHome() {
  const { t } = useSettings();
  const h = t.parents.home;
  return (
    <div>
      <ul className="grid gap-x-9 gap-y-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-8">
        {h.items.map(([title, text], i) => (
          <li key={title} className={`flex items-center gap-4 ${i % 3 === 1 ? "lg:mt-6" : ""}`}>
            <span className="decor relative grid size-[4.6rem] shrink-0 place-items-center lg:size-[7.6rem]">
              <Shape name={HOME_ICONS[i].shape} className={HOME_ICONS[i].color} />
              <Deco name={HOME_ICONS[i].icon} className="relative w-[52%]" />
            </span>
            <div>
              <h3 className="text-[1.08rem] font-extrabold text-pine lg:text-[1.25rem]">{title}</h3>
              <p className="mt-0.5 leading-snug lg:mt-1">{text}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-4 max-w-[44rem] text-center leading-snug font-semibold text-moss lg:mt-8">{h.note}</p>
    </div>
  );
}

const RULE_ICONS = ["alarm_clock", "crescent_moon", "socks", "thermometer", "speech_balloon", "green_heart"];
/** Шаги стоят на волне: высота каждого совпадает с линией тропинки. */
const RULE_OFFSET = ["lg:pt-[7rem]", "lg:pt-[1rem]", "lg:pt-[7rem]", "lg:pt-[1rem]", "lg:pt-[7rem]", "lg:pt-[1rem]"];

function DailyRules() {
  const { t } = useSettings();
  return (
    <div className="relative">
      <svg viewBox="0 0 1200 240" preserveAspectRatio="none" aria-hidden="true" className="decor absolute inset-x-0 top-0 hidden h-[15rem] w-full text-orange lg:block">
        <path d="M100 170C180 170 220 75 300 75S420 170 500 170S620 75 700 75S820 170 900 170S1020 75 1100 75" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeDasharray="1 13" vectorEffect="non-scaling-stroke" />
      </svg>
      <ol className="relative grid gap-3 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-6 lg:gap-3">
        {t.parents.rules.items.map(([title, text], i) => (
          <li key={title} className={`flex items-center gap-4 lg:block lg:text-center ${RULE_OFFSET[i]}`}>
            <span className={`relative grid size-[4.4rem] shrink-0 place-items-center lg:mx-auto lg:size-[7.2rem]`}>
              <Shape name={i % 2 ? "scallop" : "pebble"} className={["text-mint", "text-peach", "text-beige"][i % 3]} />
              <Deco name={RULE_ICONS[i]} className="relative w-[54%]" />
              <span className="absolute -top-1 -left-1 grid size-7 place-items-center rounded-full bg-pine font-display text-base font-extrabold text-cream lg:top-0 lg:left-0 lg:size-9 lg:text-lg">{i + 1}</span>
            </span>
            <div className="lg:mt-2">
              <h3 className="text-[1.05rem] font-extrabold text-pine lg:text-[1.1rem]">{title}</h3>
              <p className="mt-0.5 leading-snug lg:mt-1">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function InfoDialog({ id, onClose }: { id: "enroll" | "bring" | "faq"; onClose: () => void }) {
  const { t } = useSettings();
  const p = t.parents;
  return (
    <Modal title={p[id].title} onClose={onClose}>
      {id === "enroll" && (
        <ol className="grid gap-3">
          {p.enroll.steps.map((step, i) => (
            <li key={step} className="flex items-center gap-3 leading-snug font-semibold">
              <span className="relative grid size-11 shrink-0 place-items-center font-display text-lg font-extrabold">
                <Shape name="flower" className="text-peach" />
                <span className="relative">{i + 1}</span>
              </span>
              {step}
            </li>
          ))}
        </ol>
      )}
      {id === "bring" && (
        <>
          <ul className="grid gap-3">
            {p.bring.steps.map((step, i) => (
              <li key={step} className="flex items-center gap-3 leading-snug font-semibold">
                <Deco name={["backpack", "running_shoe", "maple_leaf", "teddy_bear"][i]} className="w-11 shrink-0" />
                {step}
              </li>
            ))}
          </ul>
          <p className="mt-4 leading-snug text-moss">{p.bring.note}</p>
        </>
      )}
      {id === "faq" && (
        <div className="grid gap-2">
          {p.faq.items.map(([question, answer]) => (
            <details key={question} name="faq" className="group outline-hc rounded-[1.8rem_1.300rem_2rem_1.100rem] bg-beige open:bg-mint">
              <summary className="flex min-h-12 list-none items-center justify-between gap-3 px-5 py-2 leading-tight font-extrabold [&::-webkit-details-marker]:hidden">
                {question}
                <Glyph name="plus" className="size-5 transition-transform duration-200 group-open:rotate-45" />
              </summary>
              <p className="px-5 pb-3 leading-snug">{answer}</p>
            </details>
          ))}
        </div>
      )}
      <OutLink href={CONTACTS.whatsapp} className="btn btn-orange mt-5 w-full">
        <WhatsAppGlyph /> {p.admin}
      </OutLink>
    </Modal>
  );
}
