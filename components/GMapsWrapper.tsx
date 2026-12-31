"use client";

import { MapPin } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "./LanguageProvider";
import { Button } from "./ui/button";

const EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3073.1559759340234!2d-4.420047024316219!3d36.72061547226998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd72f7eab9b5d1db%3A0x72bc70c964779521!2sC%2F%20Alcazabilla%2C%201%2C%20Distrito%20Centro%2C%2029015%20M%C3%A1laga!5e1!3m2!1ses!2ses!4v1762448363629!5m2!1ses!2ses";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Calle+Alcazabilla+1+M%C3%A1laga";

/** Google Maps puede usar cookies: solo se carga si el visitante lo pide. */
export default function GMapsWrapper() {
  const { t } = useLanguage();
  const [isShown, setIsShown] = useState(false);

  if (isShown) {
    return (
      <iframe
        src={EMBED_URL}
        title={`${t.ui.map.title}: Calle Alcazabilla, 1, Málaga`}
        height={450}
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        className="block w-full border-0"
      />
    );
  }

  return (
    <section className="bg-muted px-4 py-14 md:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            {t.ui.map.title}
          </h2>
          <p className="mt-2 flex items-center gap-2 text-lg">
            <MapPin className="h-5 w-5 shrink-0 text-primary" />
            Calle Alcazabilla, 1, Málaga
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            {t.ui.map.notice}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button className="h-12 px-6 text-base" onClick={() => setIsShown(true)}>
            {t.ui.map.load}
          </Button>
          <Button asChild variant="outline" className="h-12 px-6 text-base">
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
              {t.ui.map.open}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
