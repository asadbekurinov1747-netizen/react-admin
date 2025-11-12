import React from "react";
import ItemForm from "../components/ItemForm";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function AddItem() {
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await api.post("/title", data);
      toast.success("Item successfully added!");
      navigate("/");
    } catch (e) {
      console.error(e);
      toast.error("Failed to add item!");
    }
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Add New Item</h2>
      <ItemForm onSubmit={onSubmit} />
    </div>
  );
}
