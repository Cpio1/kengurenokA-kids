"use client";

import { useSettings } from "@/components/Providers";
import { asset } from "@/lib/site";

export default function NotFound() {
  const { t } = useSettings();
  return (
    <main className="grid min-h-svh place-content-center justify-items-center gap-5 p-6 text-center">
      <img src={asset("/illustrations/joey.svg")} alt="" width={723} height={684} className="h-48 w-auto" />
      <h1 className="text-3xl font-extrabold text-pine">{t.notFound.title}</h1>
      <a href={asset("/")} className="btn btn-orange">{t.notFound.back}</a>
    </main>
  );
}
