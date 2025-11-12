import React, { useEffect, useState } from "react";
import ItemForm from "../components/ItemForm";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

const API_URL = "https://688b48e92a52cabb9f51071f.mockapi.io/3eok2pok3r/title";

export default function EditItem() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const navigate = useNavigate();

  // 🔹 Bitta elementni olish
  const getItem = async (id) => {
    try {
      const res = await axios.get(`${API_URL}/${id}`);
      return res.data;
    } catch (err) {
      console.error("GET error:", err);
      toast.error("Failed to load item");
    }
  };

  // 🔹 Elementni yangilash
  const updateItem = async (id, data) => {
    try {
      const res = await axios.put(`${API_URL}/${id}`, data);
      return res.data;
    } catch (err) {
      console.error("PUT error:", err);
      toast.error("Failed to update item!");
      throw err;
    }
  };

  useEffect(() => {
    getItem(id).then((data) => {
      if (data) setItem(data);
    });
  }, [id]);

  const onSubmit = async (data) => {
    try {
      await updateItem(id, data);
      toast.success("✅ Item updated successfully!");
      navigate("/"); // tahrirdan so‘ng bosh sahifaga o‘tadi
    } catch (e) {
      toast.error("❌ Update failed!");
    }
  };

  if (!item) return <p className="text-center mt-10 text-gray-500">Loading...</p>;

  return (
    <div className="max-w-lg mx-auto bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-semibold text-center mb-4 text-blue-600 dark:text-blue-300">
        Edit Item
      </h2>
      <ItemForm onSubmit={onSubmit} defaultValues={item} />
    </div>
  );
}
