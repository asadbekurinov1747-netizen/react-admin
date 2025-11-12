import React from "react";
import { Link } from "react-router-dom";
import { Drawer, IconButton, Typography } from "@material-tailwind/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

export default function Sidebar({ open, setOpen }) {
  return (
    <>
      <aside className="hidden md:block w-64 bg-[#0a1d37] text-white p-6">
        <div className="mb-6 flex flex-col items-center gap-3">
          <img src="/rent car.png.png" alt="logo" className="w-16 h-16 rounded-md" />
          <Typography variant="h6" className="text-white text-lg">715 RentCar</Typography>
        </div>

        <nav className="flex flex-col gap-2 text-sm">
          <Link to="/light-cars" className="px-3 py-2 rounded hover:bg-[#152b54]">🚗 Comfort Cars</Link>
          <Link to="/trucks" className="px-3 py-2 rounded hover:bg-[#152b54]">🚗 Sport Cars</Link>
          <hr className="my-4 border-gray-600" />
          <Link to="/add/light" className="px-3 py-2 rounded hover:bg-[#152b54]">➕ Add Comfort Car</Link>
          <Link to="/add/truck" className="px-3 py-2 rounded hover:bg-[#152b54]">➕ Add Sport Car</Link>
        </nav>
      </aside>

     
      <div className="md:hidden">
        <IconButton
          variant="text"
          color="white"
          onClick={() => setOpen(true)}
          className="fixed top-4 left-4 z-50 bg-[#0a1d37]"
        >
          <Bars3Icon className="h-6 w-6 text-white" />
        </IconButton>

        <Drawer open={open} onClose={() => setOpen(false)} className="bg-[#0a1d37] text-white">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <img src="/rent car.png.png" alt="logo" className="w-10 h-10 rounded-md" />
                <Typography variant="h6" className="text-white">715 RentCar</Typography>
              </div>
              <IconButton variant="text" onClick={() => setOpen(false)}>
                <XMarkIcon className="h-6 w-6 text-white" />
              </IconButton>
            </div>

            <nav className="flex flex-col gap-2">
              <Link to="/light-cars" onClick={() => setOpen(false)} className="px-3 py-2 rounded hover:bg-[#152b54]">🚗 Comfort mashinalar</Link>
              <Link to="/trucks" onClick={() => setOpen(false)} className="px-3 py-2 rounded hover:bg-[#152b54]">🚗 Sport mashinalar</Link>
              <hr className="my-4 border-gray-600" />
              <Link to="/add/light" onClick={() => setOpen(false)} className="px-3 py-2 rounded hover:bg-[#152b54]">➕ Add Comform Car</Link>
              <Link to="/add/truck" onClick={() => setOpen(false)} className="px-3 py-2 rounded hover:bg-[#152b54]">➕ Add Sport Car</Link>
            </nav>
          </div>
        </Drawer>
      </div>
    </>
  );
}
