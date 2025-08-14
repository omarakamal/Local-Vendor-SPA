import { useState } from "react";
import { api } from "../services/api";
import { useAuth } from "../store/auth";
import { useNavigate } from "react-router-dom";

export default function Login(){
  const [username,setUsername]=useState(""); 
  const [password,setPassword]=useState(""); 
  const setToken = useAuth(s=>s.setToken);
  const nav = useNavigate();

  async function onSubmit(e){
    e.preventDefault();
    const { data } = await api.post("/auth/login/", { username, password });
    setToken(data.access); 
    nav("/admin");
  }
  return (
    <main className="max-w-md mx-auto p-6">
      <h1 className="text-xl font-semibold mb-4">Login</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <input className="w-full border p-2 rounded" placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} />
        <input type="password" className="w-full border p-2 rounded" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="px-4 py-2 bg-black text-white rounded">Login</button>
      </form>
    </main>
  );
}
