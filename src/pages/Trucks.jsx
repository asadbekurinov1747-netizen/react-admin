import React, { useEffect, useState } from "react";
import ItemTable from "../components/ItemTable";
import { toast } from "react-toastify";
import { getTrucks, deleteTruck } from "../api";

export default function Trucks() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await getTrucks();
      setItems(res.data);
    } catch (e) {
      console.error(e);
      toast.error("Failed to fetch trucks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleDelete = async (id) => {
    if (!confirm("Are you sure?")) return;
    try {
      await deleteTruck(id);
      toast.success("Deleted");
      fetchData();
    } catch (e) {
      console.error(e);
      toast.error("Delete failed");
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold">Sport Cars</h2>
        <a href="/add/truck" className="bg-emerald-600 text-white px-4 py-2 rounded shadow">Add New</a>
      </div>

      {loading ? <p>Loading...</p> : <ItemTable items={items} onDelete={handleDelete} type="truck" />}
    </div>
  );
}
