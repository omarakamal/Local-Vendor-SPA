import i18n from "i18next";
import { initReactI18next } from "react-i18next";

export const resources = {
  en: { t: { title: "Local Vendor", search: "Search products…" } },
  ar: { t: { title: "المتجر المحلي", search: "ابحث عن المنتجات…" } },
};

i18n.use(initReactI18next).init({
  resources, lng: "en", fallbackLng: "en", interpolation: { escapeValue: false }
});

export function setDir(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
}

export default i18n;
