import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "../services/api";
import { useCart } from "../store/cart";

export default function Product(){
  const { slug } = useParams();
  const [p,setP]=useState(null);
  const add = useCart(s=>s.add);

  useEffect(()=>{ api.get(`/products/${slug}/`).then(r=>setP(r.data)); },[slug]);
  if(!p) return <main className="p-6">Loading…</main>;

  return (
    <main className="max-w-4xl mx-auto p-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gray-100 rounded h-80 flex items-center justify-center">img {p.images?.[0]?.object_key}</div>
        <div>
          <h1 className="text-2xl font-semibold mb-2">{p.name_en}</h1>
          <div className="text-gray-700 mb-4">{(p.price_cents/100).toFixed(2)} BHD</div>
          <p className="mb-6">{p.description_en}</p>
          <button className="px-4 py-2 bg-black text-white rounded" onClick={()=>add(p,1)}>Add to cart</button>
        </div>
      </div>
    </main>
  );
}
