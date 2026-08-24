import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en.json";
import ar from "./locales/ar.json";

const STORAGE_KEY = "3azoza:lang";
const RTL_LANGUAGES = ["ar"];

function getInitialLanguage() {
  if (typeof window === "undefined") return "en";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "ar") return stored;
  } catch {
    // ignore
  }
  return "en";
}

function applyDocumentDirection(lng) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = lng;
  document.documentElement.dir = RTL_LANGUAGES.includes(lng) ? "rtl" : "ltr";
}

const initialLanguage = getInitialLanguage();

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ar: { translation: ar },
  },
  lng: initialLanguage,
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

// Keep <html lang>/<html dir> and localStorage in sync with the active
// language, both on initial load and whenever it changes.
applyDocumentDirection(initialLanguage);

i18n.on("languageChanged", (lng) => {
  applyDocumentDirection(lng);
  try {
    window.localStorage.setItem(STORAGE_KEY, lng);
  } catch {
    // localStorage may be unavailable (private mode, etc.) — fail silently
  }
});

export default i18n;