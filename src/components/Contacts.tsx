"use client";

import { asset, CONTACTS } from "@/lib/site";
import { useSettings } from "./Providers";
import { Edge, Shape } from "./Shape";
import { Deco, Glyph, OutLink, Reveal, WhatsAppGlyph } from "./ui";

export function Contacts() {
  const { t } = useSettings();
  const c = t.contacts;
  const rows = [
    { glyph: "pin", label: c.addressLabel, value: c.address },
    { glyph: "clock", label: c.hoursLabel, value: CONTACTS.hours },
    { glyph: "phone", label: c.phoneLabel, value: CONTACTS.phone, href: CONTACTS.phoneHref },
  ] as const;

  return (
    <section id="contacts" aria-labelledby="contacts-title" className="section bg-mint pb-0!">
      <Edge name="arc" className="text-mint" />
      <div className="wrap grid items-center gap-6 md:grid-cols-2 lg:my-auto lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14">
        <Reveal from="left" className="min-w-0">
          <h2 id="contacts-title" className="title">{c.title}</h2>
          <p className="mt-1 leading-snug font-semibold lg:text-[1.15rem]">{c.lead}</p>
          <address className="mt-4 not-italic lg:mt-6">
            <p className="font-display text-xl font-extrabold text-pine lg:text-[1.7rem]">{c.company}</p>
            <dl className="mt-3 grid gap-3 lg:mt-4 lg:gap-4">
              {rows.map((row, i) => (
                <div key={row.label} className="flex items-center gap-3.5">
                  <span className="relative grid size-12 shrink-0 place-items-center text-pine lg:size-14">
                    <Shape name={(["drop", "sun", "flower"] as const)[i]} className={["text-orange", "text-cream", "text-peach"][i]} />
                    <Glyph name={row.glyph} className="relative size-6" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-[0.95rem] leading-tight font-bold text-moss">{row.label}</dt>
                    <dd className="leading-snug font-bold lg:text-[1.15rem]">
                      {"href" in row ? (
                        <a href={row.href} className="inline-block py-0.5 underline decoration-orange decoration-2 underline-offset-4">{row.value}</a>
                      ) : (
                        row.value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </address>
          <div className="a11y-stack mt-5 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap lg:mt-7">
            <a href={CONTACTS.phoneHref} className="btn btn-orange">
              <Glyph name="phone" /> {c.call}
            </a>
            <OutLink href={CONTACTS.whatsapp} className="btn btn-pine">
              <WhatsAppGlyph /> WhatsApp
            </OutLink>
            <OutLink href={CONTACTS.instagram} className="btn btn-line col-span-2">
              <Glyph name="instagram" /> {CONTACTS.instagramHandle}
            </OutLink>
          </div>
        </Reveal>

        {/* Рисованный «островок» вместо карты: точное место открывают кнопки */}
        <Reveal from="right" className="relative mx-auto w-full min-w-0 max-w-[36rem] px-3 pt-5 pb-9 lg:px-10 lg:pt-10 lg:pb-14">
          <Shape name="island" className="text-cream" />
          <div aria-hidden="true" className="decor relative mx-auto h-32 max-w-[22rem] lg:h-[15.5rem]">
            <svg viewBox="0 0 400 230" className="absolute inset-0 h-full w-full">
              <path d="M18 176C90 120 130 214 206 160S320 70 384 98" fill="none" stroke="var(--color-peach)" strokeWidth="30" strokeLinecap="round" />
              <path d="M18 176C90 120 130 214 206 160S320 70 384 98" fill="none" stroke="var(--color-cream)" strokeWidth="3" strokeDasharray="10 10" strokeLinecap="round" />
            </svg>
            <Deco name="house_with_garden" className="absolute top-[8%] left-[38%] w-[25%]" />
            <Deco name="round_pushpin" className="sway absolute -top-[6%] left-[60%] w-[13%]" />
            <Deco name="deciduous_tree" className="absolute top-[14%] left-[10%] w-[18%]" />
            <Deco name="mushroom" className="absolute right-[8%] bottom-[10%] w-[10%]" />
            <img src={asset("/illustrations/joey.svg")} alt="" width={723} height={684} loading="lazy" className="absolute bottom-0 left-[50%] h-[42%] w-auto" />
          </div>
          <div className="relative text-center">
            <p className="font-display text-xl font-extrabold text-pine lg:text-[1.5rem]">{c.mapTitle}</p>
            <p className="font-semibold">{c.mapText}</p>
            <div className="mt-3 flex flex-wrap justify-center gap-2 lg:gap-2.5">
              <OutLink href={CONTACTS.map2gis} className="btn btn-orange btn-sm">
                <Glyph name="pin" /> {c.map}
              </OutLink>
              <OutLink href={CONTACTS.route} className="btn btn-line btn-sm">
                <Glyph name="route" /> {c.route}
              </OutLink>
            </div>
          </div>
        </Reveal>
      </div>

      <footer className="relative mt-10 bg-pine py-4 text-cream lg:mt-8">
        <Edge name="bushes" className="text-pine" />
        <div className="wrap flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-center font-bold sm:justify-between">
          <span>{c.company}</span>
          <span className="font-display">{t.footer}</span>
        </div>
      </footer>
    </section>
  );
}
