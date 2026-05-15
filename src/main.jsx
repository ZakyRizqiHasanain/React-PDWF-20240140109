import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import "./index.css";

import App from "./App.jsx";

import Dashboard from "./pages/Dashboard.jsx";
import Company from "./pages/Company.jsx";
import Landing from "./pages/Landing.jsx";
import Portofolio from "./pages/Portofolio.jsx";
import Catalog from "./pages/Catalog.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/company" element={<Company />} />
        <Route path="/landing" element={<Landing />} />
        <Route path="/portofolio" element={<Portofolio />} />
        <Route path="/catalog" element={<Catalog />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);