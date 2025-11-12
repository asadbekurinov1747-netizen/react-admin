import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import LightCars from "./pages/LightCars";
import Trucks from "./pages/Trucks";
import AddLightCar from "./pages/AddLightCar";
import AddTruck from "./pages/AddTruck";
import EditLightCar from "./pages/EditLightCar";
import EditTruck from "./pages/EditTruck";
import { FooterWithSocialLinks } from "./components/Footer";
import { useTranslation } from "react-i18next";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const {t,i18} = useTranslation
  const translation = (lang) => {
    i18next.changeLanguage(lang)
  }

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <BrowserRouter>
      <div className={`flex min-h-screen ${darkMode ? "bg-gray-900 text-white" : "bg-[#f2f4f7] text-gray-900"}`}>
        <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

        <div className="flex-1 flex flex-col transition-all duration-500">
          <Header setSidebarOpen={setSidebarOpen} darkMode={darkMode} setDarkMode={setDarkMode} />

          <main className="p-6 flex-1 overflow-auto">
            <Routes>
              <Route path="/" element={<LightCars />} />
              <Route path="/light-cars" element={<LightCars />} />
              <Route path="/trucks" element={<Trucks />} />
              <Route path="/add/light" element={<AddLightCar />} />
              <Route path="/add/truck" element={<AddTruck />} />
              <Route path="/edit/light/:id" element={<EditLightCar />} />
              <Route path="/edit/truck/:id" element={<EditTruck />} />
            </Routes>
          </main>
<FooterWithSocialLinks/>
          <ToastContainer position="top-center" autoClose={2000} theme={darkMode ? "dark" : "colored"} />
        </div>
      </div>
    </BrowserRouter>
  );
}
