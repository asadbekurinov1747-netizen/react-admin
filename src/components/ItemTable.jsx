import React from "react";
import { Button } from "@material-tailwind/react";
import { Link } from "react-router-dom";

export default function ItemTable({ items = [], onDelete, type = "light" }) {
  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow p-4">
      <table className="min-w-full border border-gray-200 rounded-lg">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Image</th>
            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Model</th>
            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {items.map((it) => (
            <tr key={it.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-4 py-3 text-sm text-gray-700">{it.id}</td>
              <td className="px-4 py-3">
                <img src={it.img || "/logo.png"} alt={it.name} className="w-28 h-16 object-cover rounded" />
              </td>
              <td className="px-4 py-3 text-sm text-gray-900">{it.name || it.title}</td>
              <td className="px-4 py-3 text-sm text-gray-700">{it.model}</td>
              <td className="px-4 py-3 text-sm text-gray-700">{it.price}</td>
              <td className="px-4 py-3 text-sm">
                <Link to={type === "light" ? `/edit/light/${it.id}` : `/edit/truck/${it.id}`}>
                  <Button size="sm" variant="outlined" color="blue" className="mr-2">Edit</Button>
                </Link>
                <Button size="sm" color="red" onClick={() => onDelete(it.id)}>Delete</Button>
              </td>
            </tr>
          ))}
          {items.length === 0 && (
            <tr>
              <td colSpan="6" className="px-4 py-4 text-center text-sm text-gray-500">No items yet</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
