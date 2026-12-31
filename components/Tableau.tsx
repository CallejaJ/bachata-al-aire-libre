"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "./LanguageProvider";
import { SectionHeading } from "./SectionHeading";
import { Button } from "./ui/button";

// Las primeras se ven siempre; el resto, al pulsar "Ver todas las fotos".
const FEATURED = [19, 14, 30, 24, 15, 28, 13, 25];
const REST = Array.from({ length: 31 }, (_, i) => i + 1).filter(
  (n) => !FEATURED.includes(n)
);
const ROTATIONS = [-2, 1.5, -1, 2, 1, -1.5, 2, -1];

const photoSrc = (n: number) =>
  `/images/tableau/bachatamalaga${n === 1 ? "" : n}.webp`;

export function Tableau() {
  const { t } = useLanguage();
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const photos = showAll ? [...FEATURED, ...REST] : FEATURED;

  useEffect(() => {
    if (selected !== null) dialogRef.current?.showModal();
  }, [selected]);

  return (
    <section className="bg-muted px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title={t.slider.title} />
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {photos.map((n, index) => (
            <li
              key={n}
              style={{ rotate: `${ROTATIONS[index % ROTATIONS.length]}deg` }}
            >
              <button
                type="button"
                onClick={() => setSelected(n)}
                className="block w-full cursor-zoom-in bg-white p-2 pb-6 shadow-md transition-transform hover:scale-[1.03] md:p-3 md:pb-9"
              >
                <span className="relative block aspect-square overflow-hidden">
                  <Image
                    src={photoSrc(n)}
                    alt={`${t.ui.gallery.alt} (${index + 1})`}
                    fill
                    sizes="(max-width: 768px) 50vw, 270px"
                    className="object-cover"
                  />
                </span>
              </button>
            </li>
          ))}
        </ul>
        <Button
          variant="outline"
          className="mt-10 h-12 px-6 text-base"
          aria-expanded={showAll}
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? t.ui.gallery.showLess : t.ui.gallery.showAll}
        </Button>
      </div>

      {selected !== null && (
        <dialog
          ref={dialogRef}
          aria-label={t.ui.gallery.alt}
          onClose={() => setSelected(null)}
          onClick={() => dialogRef.current?.close()}
          className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-black/90 p-4"
        >
          <button
            type="button"
            aria-label={t.ui.gallery.close}
            className="absolute right-4 top-4 z-10 rounded-full bg-black/60 p-2.5 text-white hover:bg-black"
          >
            <X className="h-7 w-7" />
          </button>
          <div className="relative h-full w-full">
            <Image
              src={photoSrc(selected)}
              alt={t.ui.gallery.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
        </dialog>
      )}
    </section>
  );
}
