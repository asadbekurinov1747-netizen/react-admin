import React from "react";
import { motion } from "framer-motion";
import { Carousel } from "@material-tailwind/react";

export default function Header({ setSidebarOpen, darkMode, setDarkMode }) {
  return (
    <header className={`flex items-center justify-between p-4 shadow-md transition-colors duration-500 ${
      darkMode ? "bg-gray-800" : "bg-[#0a1d37]"
    }`}>
     
      <motion.div
        className="flex items-center gap-3"
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <img src="/rent car.png.png" alt="logo" className="w-16 h-16 rounded-lg shadow-lg" />
        <h1 className="text-white text-2xl font-semibold">715 RentCar</h1>
      </motion.div>

      
      <div className="flex-1 max-w-2xl mx-6">
        <Carousel className="rounded-xl overflow-hidden h-32 shadow-lg" transition={{ duration: 1 }} autoplay loop>
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiparUWih9Is1hKDHk8a0ePZFEF3OjnpGHOQ&s" className="w-full h-full object-cover" />
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_jSsBW14ffJwtb8f44vBtyR2RU7YGQhhF7g&s" className="w-full h-full object-cover" />
          <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover" />
        </Carousel>
      </div>

     
      <motion.button
        onClick={() => setDarkMode(!darkMode)}
        whileTap={{ scale: 0.9 }}
        className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
          darkMode
            ? "bg-gray-700 text-white hover:bg-gray-600"
            : "bg-white text-gray-900 hover:bg-gray-200"
        }`}
      >
        {darkMode ? "Light Mode" : "Dark Mode"}
      </motion.button>
    </header>
  );
}
