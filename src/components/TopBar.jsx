import { useTranslation } from "react-i18next";
import { setDir, resources } from "../i18n";

export default function TopBar(){
  const { i18n } = useTranslation();
  function switchTo(lang){ i18n.changeLanguage(lang); setDir(lang); }
  return (
    <header className="sticky top-0 z-10 bg-white border-b p-3 flex items-center justify-between">
      <div className="font-semibold">{resources[document.documentElement.lang].t.title}</div>
      <div className="flex gap-2">
        <button className="px-3 py-1 border rounded" onClick={()=>switchTo("en")}>EN</button>
        <button className="px-3 py-1 border rounded" onClick={()=>switchTo("ar")}>AR</button>
      </div>
    </header>
  );
}
