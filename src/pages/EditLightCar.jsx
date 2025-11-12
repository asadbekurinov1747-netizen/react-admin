import React, { useEffect, useState } from "react";
import ItemForm from "../components/ItemForm";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

const API_URL = "https://688b48e92a52cabb9f51071f.mockapi.io/3eok2pok3r/mashinalar";

export default function EditLightCar() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const navigate = useNavigate();

  // 🔹 Bitta mashinani olish
  const getLightCar = async (id) => {
    const res = await axios.get(`${API_URL}/${id}`);
    return res;
  };

  // 🔹 Ma'lumotni yangilash
  const updateLightCar = async (id, data) => {
    const res = await axios.put(`${API_URL}/${id}`, data);
    return res;
  };

  useEffect(() => {
    getLightCar(id)
      .then((res) => setItem(res.data))
      .catch((err) => {
        console.error(err);
        toast.error("Failed to load data");
      });
  }, [id]);

  const onSubmit = async (data) => {
    try {
      await updateLightCar(id, data);
      toast.success("✅ Updated successfully");
      navigate("/light-cars");
    } catch (e) {
      console.error(e);
      toast.error("❌ Update failed");
    }
  };

  if (!item) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-lg mx-auto p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md">
      <h2 className="text-2xl font-semibold mb-4 text-center text-blue-600 dark:text-blue-300">
        Edit Light Car
      </h2>
      <ItemForm onSubmit={onSubmit} defaultValues={item} />
    </div>
  );
}
