"use client";

import { useState } from "react";
import { DOCUMENTS, type DocumentCategory, type DocumentItem } from "@/lib/documents";
import { asset, CONTACTS } from "@/lib/site";
import { useSettings } from "./Providers";
import { Edge, Shape } from "./Shape";
import { Deco, Modal, OutLink, Reveal, WhatsAppGlyph } from "./ui";

/** Листки висят на верёвке: провисание и наклон у каждого свои. */
const SHEETS: { id: DocumentCategory; icon: string; color: string; hang: string }[] = [
  { id: "founding", icon: "scroll", color: "text-cream", hang: "lg:mt-[3.1rem] lg:-rotate-2" },
  { id: "permits", icon: "clipboard", color: "text-mint", hang: "lg:mt-[4.7rem] lg:rotate-1" },
  { id: "rules", icon: "open_book", color: "text-cream", hang: "lg:mt-[4.7rem] lg:-rotate-1" },
  { id: "other", icon: "page_facing_up", color: "text-mint", hang: "lg:mt-[3.1rem] lg:rotate-2" },
];

export function Documents() {
  const { t, lang } = useSettings();
  const [category, setCategory] = useState<DocumentCategory | null>(null);
  const [pdf, setPdf] = useState<Extract<DocumentItem, { file: string }> | null>(null);

  return (
    <section id="documents" aria-labelledby="documents-title" className="section bg-peach">
      <Edge name="tide" className="text-peach" />
      <div className="wrap">
        <Reveal className="text-center">
          <h2 id="documents-title" className="title">{t.documents.title}</h2>
          <p className="mt-1.5 leading-snug font-semibold lg:text-[1.15rem]">{t.documents.lead}</p>
        </Reveal>

        <div className="relative mt-5 lg:mt-6">
          <svg viewBox="0 0 1200 110" preserveAspectRatio="none" aria-hidden="true" className="decor absolute inset-x-0 top-0 hidden h-[6.9rem] w-full lg:block">
            <path d="M0 14Q600 150 1200 14" fill="none" stroke="var(--color-pine)" strokeWidth="3" vectorEffect="non-scaling-stroke" />
          </svg>
          <Deco name="kangaroo" className="absolute top-0 left-1/2 hidden w-[4.2rem] -translate-x-1/2 lg:block" />
          <ul className="a11y-stack relative grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-8">
            {SHEETS.map((sheet, i) => {
              const [title, text] = t.documents.categories[sheet.id];
              const count = DOCUMENTS[sheet.id].length;
              return (
                <li key={sheet.id} className={sheet.hang}>
                  <Reveal delay={i * 0.05} className="relative flex h-full flex-col items-center px-4 pt-6 pb-8 text-center lg:min-h-[21rem] lg:px-7 lg:pt-9 lg:pb-11">
                    <Shape name="paper" className={sheet.color} />
                    {/* прищепка */}
                    <span aria-hidden="true" className="decor absolute -top-2.5 left-1/2 h-8 w-3.5 -translate-x-1/2 rounded-[0.5rem_0.5rem_0.3rem_0.3rem] bg-orange shadow-[inset_0_-0.5rem_0_0_rgb(53_75_54/0.18)] lg:h-10 lg:w-4" />
                    <Deco name={sheet.icon} className="relative w-12 lg:w-[5rem]" />
                    <h3 className="relative mt-2 text-[1.05rem] font-extrabold text-pine lg:mt-3 lg:text-[1.35rem]">{title}</h3>
                    <p className="relative mt-1 hidden leading-snug sm:block">{text}</p>
                    <div className="relative mt-auto pt-2">
                      {count > 0 ? (
                        <button type="button" aria-haspopup="dialog" onClick={() => setCategory(sheet.id)} className="btn btn-orange btn-sm">
                          {t.documents.list} ({count})
                        </button>
                      ) : (
                        <p className="text-[0.95rem] leading-tight font-bold text-moss">{t.documents.soon}</p>
                      )}
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-5 text-center lg:mt-7">
          <OutLink href={CONTACTS.whatsapp} className="btn btn-pine">
            <WhatsAppGlyph /> {t.documents.ask}
          </OutLink>
        </div>
      </div>

      {category && !pdf && (
        <Modal title={t.documents.categories[category][0]} onClose={() => setCategory(null)}>
          <ul className="grid gap-2">
            {DOCUMENTS[category].map((doc) => (
              <li key={doc.title.ru}>
                {"file" in doc ? (
                  <button type="button" onClick={() => setPdf(doc)} className="btn btn-line w-full justify-start!">
                    <Deco name="page_facing_up" className="w-7" /> {doc.title[lang]}
                  </button>
                ) : (
                  <OutLink href={doc.url} className="btn btn-line w-full justify-start!">
                    <Deco name="page_facing_up" className="w-7" /> {doc.title[lang]}
                  </OutLink>
                )}
              </li>
            ))}
          </ul>
        </Modal>
      )}
      {pdf && (
        <Modal title={pdf.title[lang]} onClose={() => setPdf(null)}>
          {/* Телефоны часто не показывают PDF внутри страницы, поэтому кнопка есть всегда */}
          <iframe src={asset(pdf.file)} title={pdf.title[lang]} className="hidden h-[60svh] w-full rounded-2xl bg-white sm:block" />
          <OutLink href={asset(pdf.file)} className="btn btn-orange mt-3 w-full">{t.documents.newTab}</OutLink>
        </Modal>
      )}
    </section>
  );
}
