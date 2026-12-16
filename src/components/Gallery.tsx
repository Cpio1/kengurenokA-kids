"use client";

import { useRef, useState } from "react";
import type { GalleryItem } from "@/lib/gallery";
import { SHAPES, type ShapeName } from "@/lib/shapes";
import { asset, CONTACTS } from "@/lib/site";
import { Lightbox } from "./Lightbox";
import { useSettings } from "./Providers";
import { Edge, Shape } from "./Shape";
import { Deco, Glyph, OutLink, Reveal } from "./ui";

const PER_PAGE = 6;

/** Композиция на 6 рамок: сетка 12×2, у каждой рамки своя форма. */
const FRAMES: { shape: ShapeName; cell: string; backing: string }[] = [
  { shape: "blob", cell: "lg:col-span-5", backing: "text-leaf" },
  { shape: "drop", cell: "lg:col-span-3 lg:-mt-3", backing: "text-orange" },
  { shape: "pebble", cell: "lg:col-span-4 lg:mt-4", backing: "text-pine" },
  { shape: "arch", cell: "lg:col-span-3 lg:mt-2", backing: "text-orange" },
  { shape: "cloud", cell: "lg:col-span-5 lg:-mt-2", backing: "text-leaf" },
  { shape: "scallop", cell: "lg:col-span-4", backing: "text-orange" },
];

/** Пока фото нет: те же формы, но вокруг приглашения в Instagram. */
const EMPTY_FRAMES: { shape: ShapeName; cell: string; icon: string; color: string }[] = [
  { shape: "blob", cell: "lg:col-span-4 lg:col-start-1 lg:row-start-1", icon: "camera", color: "text-mint" },
  { shape: "arch", cell: "lg:col-span-2 lg:col-start-1 lg:row-start-2", icon: "kite", color: "text-cream" },
  { shape: "drop", cell: "lg:col-span-2 lg:col-start-3 lg:row-start-2", icon: "sun_with_face", color: "text-peach" },
  { shape: "flower", cell: "lg:col-span-2 lg:col-start-9 lg:row-start-1 lg:py-6", icon: "teddy_bear", color: "text-peach" },
  { shape: "bean", cell: "lg:col-span-2 lg:col-start-11 lg:row-start-1", icon: "books", color: "text-cream" },
  { shape: "cloud", cell: "lg:col-span-4 lg:col-start-9 lg:row-start-2", icon: "artist_palette", color: "text-mint" },
];

export function Gallery({ items }: { items: GalleryItem[] }) {
  const { t, lang, a11y } = useSettings();
  const [page, setPage] = useState(0);
  const [viewer, setViewer] = useState<number | null>(null);
  const track = useRef<HTMLUListElement>(null);
  const pages = Math.ceil(items.length / PER_PAGE);

  const label = (item: GalleryItem, i: number) =>
    item.caption?.[lang] ?? `${item.type === "video" ? t.gallery.video : t.gallery.photo} ${i + 1}`;

  const slide = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (el && card) el.scrollBy({ left: dir * (card.offsetWidth + 12), behavior: "smooth" });
  };

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section bg-beige">
      <Edge name="clouds" className="text-beige" />
      <div className="wrap">
        <Reveal className="flex items-end justify-between gap-4">
          <div>
            <h2 id="gallery-title" className="title">{t.gallery.title}</h2>
            <p className="mt-1 leading-snug font-semibold lg:text-[1.15rem]">{t.gallery.lead}</p>
          </div>
          {items.length > 1 && (
            <div className={`flex gap-2 ${pages > 1 ? "" : "lg:hidden"}`}>
              {([-1, 1] as const).map((dir) => (
                <button
                  key={dir}
                  type="button"
                  aria-label={dir < 0 ? t.ui.prev : t.ui.next}
                  onClick={() => {
                    if (window.matchMedia("(min-width: 64rem)").matches && !a11y.on) setPage((p) => (p + dir + pages) % pages);
                    else slide(dir);
                  }}
                  className="grid size-12 place-items-center rounded-full bg-pine text-cream transition-transform duration-200 hover:scale-105"
                >
                  <Glyph name={dir < 0 ? "left" : "right"} className="size-6" />
                </button>
              ))}
            </div>
          )}
        </Reveal>

        {items.length > 0 ? (
          <ul
            ref={track}
            className="no-bar -mx-4.5 mt-4 flex snap-x snap-mandatory scroll-px-4.5 gap-3 overflow-x-auto px-4.5 py-2 lg:mx-0 lg:grid lg:h-[34rem] lg:grid-cols-12 lg:grid-rows-2 lg:gap-x-6 lg:gap-y-4 lg:overflow-visible lg:px-0"
          >
            {items.map((item, i) => {
              const frame = FRAMES[i % PER_PAGE];
              const visible = Math.floor(i / PER_PAGE) === page;
              return (
                <li key={item.full} className={`relative aspect-[5/4] w-[78vw] max-w-[22rem] shrink-0 snap-start lg:aspect-auto lg:min-h-0 lg:w-auto lg:max-w-none ${frame.cell} ${visible ? "" : "lg:hidden"}`}>
                  <button
                    type="button"
                    onClick={() => setViewer(i)}
                    aria-label={`${t.gallery.open}: ${label(item, i)}`}
                    className="group absolute inset-0 transition-transform duration-200 hover:scale-[1.025]"
                  >
                    <Shape name={frame.shape} className={`rotate-2 scale-[1.03] ${frame.backing}`} />
                    <span className="absolute inset-0 grid place-items-center bg-mint text-pine" style={{ clipPath: `url(#clip-${frame.shape})` }}>
                      {item.thumb && (
                        <img src={asset(item.thumb)} alt="" width={item.width} height={item.height} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-[50%_35%]" />
                      )}
                      {item.type === "video" && (
                        <span className="relative grid size-16 place-items-center rounded-full bg-orange text-ink">
                          <Glyph name="play" className="size-8" />
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          /* Пустые рамки ждут настоящих фото — ничего не выдумываем */
          <div className="mt-4 grid grid-cols-3 gap-2.5 lg:mt-5 lg:h-[33rem] lg:grid-cols-12 lg:grid-rows-2 lg:gap-x-5 lg:gap-y-5">
            {EMPTY_FRAMES.map((frame, i) => (
              <div key={frame.shape} aria-hidden="true" className={`decor ${frame.cell}`}>
                <Reveal from="pop" delay={i * 0.04} className="relative grid aspect-square h-full w-full place-items-center lg:aspect-auto">
                  <Shape name={frame.shape} className={frame.color} />
                  <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-[5%] h-[90%] w-[90%] text-leaf">
                    <path d={SHAPES[frame.shape]} fill="none" stroke="currentColor" strokeWidth="2.5" strokeDasharray="7 8" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                  </svg>
                  <Deco name={frame.icon} className={`relative w-[40%] max-w-[5.6rem] ${frame.shape === "drop" ? "mt-[22%]" : ""}`} />
                </Reveal>
              </div>
            ))}
            <div className="order-last relative col-span-3 grid place-content-center px-6 pt-4 pb-2 text-center lg:order-none lg:col-span-4 lg:col-start-5 lg:row-span-2 lg:row-start-1 lg:px-[2.7rem] lg:pt-4">
              <Shape name="scallop" className="hidden text-orange lg:block" />
              <div className="relative">
                <h3 className="text-[1.45rem] font-extrabold text-pine lg:text-[1.65rem]">{t.gallery.emptyTitle}</h3>
                <p className="mt-1.5 leading-snug font-semibold lg:mt-3 lg:text-[1.02rem]">{t.gallery.emptyText}</p>
                <OutLink href={CONTACTS.instagram} className="btn btn-pine mt-3 lg:mt-5">
                  <Glyph name="instagram" /> {t.gallery.instagram}
                </OutLink>
              </div>
            </div>
          </div>
        )}
      </div>

      {viewer !== null && (
        <Lightbox items={items} index={viewer} onIndex={setViewer} onClose={() => setViewer(null)} label={label} />
      )}
    </section>
  );
}

