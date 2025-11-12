import React from "react";
import ItemForm from "../components/ItemForm";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { addTruck } from "../api";


export default function AddTruck() {
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await addTruck(data);
      toast.success("Truck added");
      navigate("/trucks");
    } catch (e) {
      console.error(e);
      toast.error("Add failed");
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Add Sport Car</h2>
      <ItemForm onSubmit={onSubmit} />
    </div>
  );
}
