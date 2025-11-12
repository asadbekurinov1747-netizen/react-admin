import React from "react";
import ItemForm from "../components/ItemForm";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { addLightCar } from "../api";


export default function AddLightCar() {
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await addLightCar(data);
      toast.success("Light car added");
      navigate("/light-cars");
    } catch (e) {
      console.error(e);
      toast.error("Add failed");
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Add Comfort Car</h2>
      <ItemForm onSubmit={onSubmit} />
    </div>
  );
}
