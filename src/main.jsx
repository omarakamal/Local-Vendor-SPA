import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import "./i18n";
import { useAuth } from "./store/auth";
import { setAuth } from "./services/api";

const token = localStorage.getItem("access");
if (token) setAuth(token);

ReactDOM.createRoot(document.getElementById("root")).render(<App />);

