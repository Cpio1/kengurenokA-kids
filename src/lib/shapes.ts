/**
 * Формы сайта. Все контуры заданы в квадрате 100×100 и тянутся под размер блока.
 * Одни и те же контуры работают и фоном карточек (Shape), и масками фото (ClipDefs).
 */
type Point = [number, number];
const n2 = (v: number) => Math.round(v * 100) / 100;

/** Растягивает точки ровно на поле 1…99 и сглаживает в замкнутую кривую. */
function smooth(points: Point[]): string {
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const p = points.map(([x, y]): Point => [
    1.5 + ((x - x0) / (x1 - x0)) * 97,
    1.5 + ((y - y0) / (y1 - y0)) * 97,
  ]);
  const at = (i: number) => p[(i + p.length) % p.length];
  let d = `M${n2(p[0][0])} ${n2(p[0][1])}`;
  for (let i = 0; i < p.length; i++) {
    const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += `C${n2(b[0] + (c[0] - a[0]) / 6)} ${n2(b[1] + (c[1] - a[1]) / 6)} ${n2(c[0] - (e[0] - b[0]) / 6)} ${n2(c[1] - (e[1] - b[1]) / 6)} ${n2(c[0])} ${n2(c[1])}`;
  }
  return d + "Z";
}

function radial(count: number, radius: (angle: number) => number): string {
  return smooth(
    Array.from({ length: count }, (_, i): Point => {
      const a = (i / count) * Math.PI * 2 - Math.PI / 2;
      const r = radius(a + Math.PI / 2);
      return [r * Math.cos(a), r * Math.sin(a)];
    }),
  );
}

/** Круглые лепестки по окружности: цветок или фестончатый край. */
function petals(count: number): string {
  const half = Math.PI / count;
  const R = 49 / (Math.cos(half) + Math.sin(half));
  const r = n2(R * Math.sin(half));
  const pt = (i: number) => {
    const a = i * 2 * half - half - Math.PI / 2;
    return `${n2(50 + R * Math.cos(a))} ${n2(50 + R * Math.sin(a))}`;
  };
  let d = `M${pt(0)}`;
  for (let i = 1; i <= count; i++) d += `A${r} ${r} 0 0 1 ${pt(i)}`;
  return d + "Z";
}

export const SHAPES = {
  flower: petals(8),
  scallop: petals(14),
  sun: radial(36, (a) => 1 + 0.07 * Math.cos(12 * a)),
  star: radial(20, (a) => 1 + 0.2 * Math.cos(5 * a)),
  pebble: radial(10, (a) => 1 + 0.1 * Math.cos(2 * a + 0.6) + 0.07 * Math.sin(3 * a)),
  blob: radial(12, (a) => 1 + 0.09 * Math.sin(2 * a + 1) + 0.08 * Math.cos(3 * a + 0.4) + 0.03 * Math.sin(5 * a)),
  bean: radial(12, (a) => 1 + 0.13 * Math.cos(3 * a + 2.4) + 0.05 * Math.cos(2 * a)),
  island: radial(12, (a) => 1 + 0.05 * Math.cos(2 * a + 0.4) + 0.05 * Math.sin(3 * a + 1)),
  cloud:
    "M17 96C7 96 1 86 1 74C1 62 7 53 15 51C14 32 25 20 37 23C42 8 54 1 65 5C76 8 82 19 82 31C92 32 99 46 99 63C99 82 93 96 83 96Z",
  drop: "M55 1C66 20 99 38 99 65C99 86 78 99 50 99C22 99 1 86 1 64C1 38 42 30 55 1Z",
  leaf: "M2 98C-4 48 28 4 98 2C104 52 70 99 2 98Z",
  arch: "M1 99V46C1 20 23 1 50 1C77 1 99 20 99 46V99C84 95 70 99 50 97C32 95 18 99 1 99Z",
  /** Листок на верёвке: мягкие углы и волнистый нижний край */
  paper: "M5 3C30 0 72 5 95 2C99 22 97 60 99 91C87 99 79 88 66 94C54 99 45 89 33 94C20 99 12 90 1 95C3 62 0 28 5 3Z",
  /** Кармашек кенгуру */
  pouch: "M1 7C20 17 80 17 99 7C101 62 95 99 66 99C56 99 44 99 34 99C5 99 -1 62 1 7Z",
} as const;

export type ShapeName = keyof typeof SHAPES;
