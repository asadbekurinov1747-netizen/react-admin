import React from "react";
import { useForm } from "react-hook-form";
import { Button, Input } from "@material-tailwind/react";

export default function ItemForm({ onSubmit, defaultValues }) {
  const { register, handleSubmit } = useForm({ defaultValues });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input label="Name" {...register("name")} />
      <Input label="Description" {...register("desc")} />
      <Input label="Price" type="number" {...register("price")} />
      <Input label="Image URL" {...register("img")} />

      <Button type="submit" color="blue" className="w-full">
        Save Changes
      </Button>
    </form>
  );
}
