import next from "eslint-config-next/core-web-vitals";
import ts from "eslint-config-next/typescript";

const config = [
  { ignores: [".next/**", "out/**", "next-env.d.ts"] },
  ...next,
  ...ts,
  // Статический экспорт: next/image не оптимизирует, картинки уже подготовлены.
  { rules: { "@next/next/no-img-element": "off" } },
];
export default config;
