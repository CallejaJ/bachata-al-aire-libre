import type { Lang } from "./lang";

/** Textos cortos de la interfaz: botones, etiquetas accesibles y avisos. */
interface UiStrings {
  nav: { how: string; benefits: string; pricing: string; menu: string; home: string };
  hero: { secondary: string; price: string; place: string; levels: string };
  gallery: { showAll: string; showLess: string; close: string; alt: string };
  pricing: { perPerson: string; noCommitment: string };
  music: { play: string; pause: string; error: string };
  map: { title: string; load: string; notice: string; open: string };
  whatsapp: {
    open: string;
    close: string;
    hello: string;
    body: string;
    start: string;
    privacy: string;
  };
  share: { label: string; copied: string };
  cookies: {
    title: string;
    text: string;
    accept: string;
    reject: string;
    more: string;
    manage: string;
  };
  social: string;
}

export const uiStrings: Record<Lang, UiStrings> = {
  es: {
    nav: { how: "Cómo funciona", benefits: "Beneficios", pricing: "Tarifas", menu: "Menú", home: "Ir al inicio" },
    hero: {
      secondary: "Cómo funciona",
      price: "10 € la clase, tu pareja gratis",
      place: "Calle Alcazabilla, 1, Málaga",
      levels: "Todos los niveles",
    },
    gallery: {
      showAll: "Ver todas las fotos",
      showLess: "Ver menos fotos",
      close: "Cerrar",
      alt: "Grupo de Bachata al Aire Libre en Málaga",
    },
    pricing: {
      perPerson: "5 € por persona si vienes con tu pareja",
      noCommitment: "Sin compromiso. Reserva por WhatsApp.",
    },
    music: {
      play: "Reproducir música",
      pause: "Pausar música",
      error: "No se ha podido reproducir la música.",
    },
    map: {
      title: "Dónde nos encontramos",
      load: "Mostrar el mapa",
      notice: "Al mostrarlo, Google Maps puede usar cookies.",
      open: "Abrir en Google Maps",
    },
    whatsapp: {
      open: "Abrir chat de WhatsApp",
      close: "Cerrar",
      hello: "¡Hola!",
      body: "¿Tienes alguna duda sobre las clases? Escríbenos y te respondemos.",
      start: "Iniciar conversación",
      privacy: "Se abrirá WhatsApp en una ventana nueva",
    },
    share: { label: "Compartir", copied: "Enlace copiado" },
    cookies: {
      title: "¿Nos dejas contar las visitas?",
      text: "Usamos Metricool para saber qué páginas interesan más. Solo se activa si aceptas.",
      accept: "Aceptar",
      reject: "Rechazar",
      more: "Política de cookies",
      manage: "Configurar cookies",
    },
    social: "Redes sociales",
  },
  en: {
    nav: { how: "How it works", benefits: "Benefits", pricing: "Pricing", menu: "Menu", home: "Go to home page" },
    hero: {
      secondary: "How it works",
      price: "€10 per class, your partner free",
      place: "Calle Alcazabilla, 1, Málaga",
      levels: "All levels",
    },
    gallery: {
      showAll: "See all photos",
      showLess: "See fewer photos",
      close: "Close",
      alt: "Bachata al Aire Libre group in Málaga",
    },
    pricing: {
      perPerson: "€5 per person if you bring your partner",
      noCommitment: "No commitment. Book on WhatsApp.",
    },
    music: { play: "Play music", pause: "Pause music", error: "The music could not be played." },
    map: {
      title: "Where we meet",
      load: "Show the map",
      notice: "Google Maps may use cookies once it is shown.",
      open: "Open in Google Maps",
    },
    whatsapp: {
      open: "Open WhatsApp chat",
      close: "Close",
      hello: "Hi!",
      body: "Any questions about the classes? Write to us and we'll reply.",
      start: "Start chat",
      privacy: "WhatsApp will open in a new window",
    },
    share: { label: "Share", copied: "Link copied" },
    cookies: {
      title: "May we count your visit?",
      text: "We use Metricool to see which pages are most useful. It only runs if you accept.",
      accept: "Accept",
      reject: "Reject",
      more: "Cookie policy",
      manage: "Cookie settings",
    },
    social: "Social media",
  },
  de: {
    nav: { how: "So funktioniert's", benefits: "Vorteile", pricing: "Preise", menu: "Menü", home: "Zur Startseite" },
    hero: {
      secondary: "So funktioniert's",
      price: "10 € pro Kurs, Partner gratis",
      place: "Calle Alcazabilla, 1, Málaga",
      levels: "Alle Niveaus",
    },
    gallery: {
      showAll: "Alle Fotos ansehen",
      showLess: "Weniger Fotos anzeigen",
      close: "Schließen",
      alt: "Gruppe von Bachata al Aire Libre in Málaga",
    },
    pricing: {
      perPerson: "5 € pro Person, wenn du deinen Partner mitbringst",
      noCommitment: "Unverbindlich. Buchung über WhatsApp.",
    },
    music: {
      play: "Musik abspielen",
      pause: "Musik pausieren",
      error: "Die Musik konnte nicht abgespielt werden.",
    },
    map: {
      title: "Unser Treffpunkt",
      load: "Karte anzeigen",
      notice: "Beim Anzeigen kann Google Maps Cookies verwenden.",
      open: "In Google Maps öffnen",
    },
    whatsapp: {
      open: "WhatsApp-Chat öffnen",
      close: "Schließen",
      hello: "Hallo!",
      body: "Hast du Fragen zu den Kursen? Schreib uns, wir antworten dir.",
      start: "Chat starten",
      privacy: "WhatsApp öffnet sich in einem neuen Fenster",
    },
    share: { label: "Teilen", copied: "Link kopiert" },
    cookies: {
      title: "Dürfen wir deinen Besuch zählen?",
      text: "Mit Metricool sehen wir, welche Seiten am meisten interessieren. Es läuft nur, wenn du zustimmst.",
      accept: "Akzeptieren",
      reject: "Ablehnen",
      more: "Cookie-Richtlinie",
      manage: "Cookie-Einstellungen",
    },
    social: "Soziale Medien",
  },
  fr: {
    nav: { how: "Comment ça marche", benefits: "Avantages", pricing: "Tarifs", menu: "Menu", home: "Aller à l'accueil" },
    hero: {
      secondary: "Comment ça marche",
      price: "10 € le cours, partenaire gratuit",
      place: "Calle Alcazabilla, 1, Málaga",
      levels: "Tous niveaux",
    },
    gallery: {
      showAll: "Voir toutes les photos",
      showLess: "Voir moins de photos",
      close: "Fermer",
      alt: "Groupe de Bachata al Aire Libre à Málaga",
    },
    pricing: {
      perPerson: "5 € par personne si vous venez avec votre partenaire",
      noCommitment: "Sans engagement. Réservation par WhatsApp.",
    },
    music: {
      play: "Écouter la musique",
      pause: "Mettre la musique en pause",
      error: "Impossible de lire la musique.",
    },
    map: {
      title: "Où nous retrouver",
      load: "Afficher la carte",
      notice: "Une fois affichée, Google Maps peut utiliser des cookies.",
      open: "Ouvrir dans Google Maps",
    },
    whatsapp: {
      open: "Ouvrir la discussion WhatsApp",
      close: "Fermer",
      hello: "Bonjour !",
      body: "Une question sur les cours ? Écrivez-nous, nous vous répondrons.",
      start: "Démarrer la discussion",
      privacy: "WhatsApp s'ouvrira dans une nouvelle fenêtre",
    },
    share: { label: "Partager", copied: "Lien copié" },
    cookies: {
      title: "Pouvons-nous compter votre visite ?",
      text: "Metricool nous montre quelles pages intéressent le plus. Il ne s'active que si vous acceptez.",
      accept: "Accepter",
      reject: "Refuser",
      more: "Politique de cookies",
      manage: "Gérer les cookies",
    },
    social: "Réseaux sociaux",
  },
};
