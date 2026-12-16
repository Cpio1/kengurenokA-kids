export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Полный адрес сайта без завершающего слэша — для SEO. В CI подставляется сам. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

/** Путь к файлу из public с учётом basePath. */
export const asset = (path: string) => `${BASE_PATH}${path}`;
export const icon = (name: string) => asset(`/illustrations/icons/${name}.webp`);

// Адрес передаём картам текстом: координаты намеренно не указаны.
const MAP_ADDRESS = "Алматы, микрорайон Калкаман-2, улица Сеитметова, 87";

export const CONTACTS = {
  phone: "+7 708 303 50 09",
  phoneHref: "tel:+77083035009",
  whatsapp: "https://wa.me/77083035009",
  instagram: "https://www.instagram.com/kengurenok_almaty/",
  instagramHandle: "@kengurenok_almaty",
  hours: "08:30–18:00",
  map2gis: `https://2gis.kz/almaty/search/${encodeURIComponent(MAP_ADDRESS)}`,
  route: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MAP_ADDRESS)}`,
} as const;
