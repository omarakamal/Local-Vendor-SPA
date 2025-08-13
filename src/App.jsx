import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Product from "./pages/Product";
import Login from "./pages/Login";
import AdminHome from "./pages/AdminHome";
import TopBar from "./components/TopBar";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App(){
  return (
    <BrowserRouter>
      <TopBar/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/product/:slug" element={<Product/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/admin" element={
          <ProtectedRoute><AdminHome/></ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}
