import { useEffect, useState } from "react";
import { api } from "../services/api";
import { useTranslation } from "react-i18next";

export default function Home(){
  const [items,setItems] = useState([]);
  const [q,setQ] = useState("");
  const { t, i18n } = useTranslation();

  useEffect(()=>{ api.get("/products/").then(r=>setItems(r.data.results || r.data)); },[]);
  async function search(){ const {data}=await api.get("/products/", {params:{q}}); setItems(data.results||data); }

  return (
    <main className="max-w-6xl mx-auto p-4">
      <div className="flex gap-2 mb-4">
        <input className="border rounded p-2 flex-1" placeholder={t("t.search")} value={q} onChange={e=>setQ(e.target.value)} />
        <button onClick={search} className="px-4 py-2 bg-black text-white rounded">Search</button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {items.map(p=>(
          <a key={p.id} href={`/product/${p.slug}`} className="border rounded-lg bg-white p-3 hover:shadow">
            <div className="aspect-square bg-gray-100 rounded mb-2 flex items-center justify-center text-sm">
              img {p.images?.[0]?.object_key}
            </div>
            <div className="font-medium">
              {i18n.language === "ar" && p.name_ar ? p.name_ar : p.name_en}
            </div>
            <div className="text-gray-600">{(p.price_cents/100).toFixed(2)} BHD</div>
          </a>
        ))}
      </div>
    </main>
  );
}
