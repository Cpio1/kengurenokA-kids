"use client";

import { A11Y_OFF, A11Y_PRESET, type A11y } from "@/lib/prefs";
import { useSettings } from "./Providers";
import { Glyph, Modal } from "./ui";

export function A11yPanel({ onClose }: { onClose: () => void }) {
  const { t, a11y, setA11y } = useSettings();
  const toggles: [keyof Pick<A11y, "contrast" | "hideImages" | "noMotion">, string][] = [
    ["contrast", t.a11y.contrast],
    ["hideImages", t.a11y.images],
    ["noMotion", t.a11y.motion],
  ];

  return (
    <Modal title={t.a11y.title} onClose={onClose}>
      {!a11y.on ? (
        <>
          <p className="mb-5 text-lg">{t.a11y.intro}</p>
          <button type="button" onClick={() => setA11y(A11Y_PRESET)} className="btn btn-orange w-full">
            <Glyph name="eye" className="size-6" /> {t.a11y.enable}
          </button>
        </>
      ) : (
        <div className="grid gap-4">
          <fieldset>
            <legend className="mb-2 font-extrabold">{t.a11y.size}</legend>
            <div className="flex flex-wrap gap-2">
              {([0, 1, 2] as const).map((size) => (
                <button
                  key={size}
                  type="button"
                  aria-pressed={a11y.size === size}
                  onClick={() => setA11y({ ...a11y, size })}
                  className={`btn btn-sm ${a11y.size === size ? "btn-pine" : "btn-line"}`}
                >
                  {t.a11y.sizes[size]}
                </button>
              ))}
            </div>
          </fieldset>
          {toggles.map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="switch"
              aria-checked={a11y[key]}
              onClick={() => setA11y({ ...a11y, [key]: !a11y[key] })}
              className="flex min-h-11 items-center justify-between gap-4 text-left font-bold"
            >
              {label}
              <span aria-hidden="true" className={`flex h-8 w-14 shrink-0 items-center rounded-full border-2 border-pine p-0.5 ${a11y[key] ? "justify-end bg-pine" : "bg-cream"}`}>
                <span className={`size-6 rounded-full ${a11y[key] ? "bg-cream" : "bg-pine"}`} />
              </span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setA11y(A11Y_OFF);
              onClose();
            }}
            className="btn btn-orange mt-1"
          >
            {t.a11y.reset}
          </button>
        </div>
      )}
    </Modal>
  );
}
