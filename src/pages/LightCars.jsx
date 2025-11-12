import React, { useEffect, useState } from "react";
import ItemTable from "../components/ItemTable";
import { toast } from "react-toastify";
import { getLightCars, deleteLightCar } from "../api";

export default function LightCars() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔹 Ma'lumotlarni olish
  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await getLightCars();
      setItems(res.data);
    } catch (e) {
      console.error(e);
      toast.error("Failed to fetch light cars");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 🔹 DELETE tugmasi uchun handler
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this car?")) return;

    try {
      await deleteLightCar(id); // API orqali o‘chiramiz
      toast.success("Deleted successfully ✅");
      fetchData(); // Jadvalni qayta yuklaymiz
    } catch (e) {
      console.error(e);
      toast.error("❌ Delete failed");
    }
  };

  return (
    <div className="max-w-5xl mx-auto mt-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold">Comfort Cars</h2>
        {/* Agar qo‘shish sahifasi kerak bo‘lsa, keyin uncomment qilasan */}
        {/* <a
          href="/add/light"
          className="bg-emerald-600 text-white px-4 py-2 rounded shadow"
        >
          Add New
        </a> */}
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <ItemTable items={items} onDelete={handleDelete} type="light" />
      )}
    </div>
  );
}
