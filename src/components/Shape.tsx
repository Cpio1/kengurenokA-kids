import { SHAPES, type ShapeName } from "@/lib/shapes";

/** Фон произвольной формы: растягивается под содержимое родителя (родитель — relative). */
export function Shape({ name, className = "" }: { name: ShapeName; className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={`shape pointer-events-none absolute inset-0 h-full w-full overflow-visible ${className}`}
    >
      <path d={SHAPES[name]} fill="currentColor" />
    </svg>
  );
}

/** Маски для фотографий: style={{ clipPath: "url(#clip-cloud)" }} */
export function ClipDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" className="absolute">
      <defs>
        {Object.entries(SHAPES).map(([name, d]) => (
          <clipPath key={name} id={`clip-${name}`} clipPathUnits="objectBoundingBox">
            <path d={d} transform="scale(0.01)" />
          </clipPath>
        ))}
      </defs>
    </svg>
  );
}

const EDGES = {
  // холмы
  hills: "M0 60V34C150 2 300 4 470 30C640 56 760 52 900 26C1040 0 1180 8 1440 40V60Z",
  // облачный край
  clouds:
    "M0 60V40C30 14 90 12 120 34C150 2 240 0 280 30C320 12 380 14 410 38C450 8 540 4 590 32C630 10 700 12 730 36C780 4 880 2 920 32C960 12 1020 14 1050 38C1090 6 1180 4 1230 32C1270 14 1400 10 1440 36V60Z",
  // капли/подтёки краски вверх
  drips:
    "M0 60V46C60 46 70 14 120 14C170 14 176 44 240 44C310 44 320 4 390 4C460 4 466 40 540 40C600 40 620 22 670 22C730 22 740 46 810 46C890 46 890 8 960 8C1030 8 1040 42 1110 42C1170 42 1180 18 1240 18C1310 18 1330 46 1440 46V60Z",
  // кустики разной величины
  bushes:
    "M0 60V40a35 16 0 0 1 70 0a55 30 0 0 1 110 0a30 14 0 0 1 60 0a70 34 0 0 1 140 0a45 20 0 0 1 90 0a25 12 0 0 1 50 0a60 30 0 0 1 120 0a80 36 0 0 1 160 0a35 16 0 0 1 70 0a50 26 0 0 1 100 0a65 32 0 0 1 130 0a30 14 0 0 1 60 0a55 28 0 0 1 110 0a85 36 0 0 1 170 0V60Z",
  // ровные фестоны
  scallops: `M0 60V30${"a40 26 0 0 1 80 0".repeat(18)}V60Z`,
  // одна мягкая дуга
  arc: "M0 60V58C360 -18 1080 -18 1440 58V60Z",
  // косая волна
  tide: "M0 60V10C260 60 520 56 760 32C1000 8 1220 6 1440 44V60Z",
} as const;

/** Край секции: рисуется поверх низа предыдущей, цвет берёт из text-* */
export function Edge({ name, className = "" }: { name: keyof typeof EDGES; className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={`edge pointer-events-none absolute bottom-[calc(100%-1px)] left-0 h-6 w-full lg:h-[2.6rem] ${className}`}
    >
      <path d={EDGES[name]} fill="currentColor" />
    </svg>
  );
}
