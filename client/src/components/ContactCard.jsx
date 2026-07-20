import { useState } from "react";
import { useForm } from "react-hook-form";
import api from "../api/axios";
import toast from "react-hot-toast";

export default function ContactCard({ contact, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const { register, handleSubmit } = useForm({ defaultValues: contact });

  async function onSubmit(data) {
    try {
      const { data: updated } = await api.put(`/contacts/${contact._id}`, data);
      onUpdate(updated);
      setEditing(false);
      toast.success("Contact updated");
    } catch {
      toast.error("Failed to update contact");
    }
  }

  async function handleDelete() {
    try {
      await api.delete(`/contacts/${contact._id}`);
      onDelete(contact._id);
      toast.success("Contact deleted");
    } catch {
      toast.error("Failed to delete contact");
    }
  }

  if (editing) {
    return (
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 flex flex-col gap-3"
      >
        <input
          {...register("name", { required: true })}
          placeholder="Name"
          className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <input
          {...register("email", { required: true })}
          placeholder="Email"
          className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <input
          {...register("phone", { required: true })}
          placeholder="Phone"
          className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 bg-indigo-600 text-white text-sm py-2 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Save
          </button>
          <button
            type="button"
            onClick={() => setEditing(false)}
            className="flex-1 bg-slate-100 text-slate-600 text-sm py-2 rounded-lg hover:bg-slate-200 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    );
  }

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 flex flex-col gap-2">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-semibold text-slate-800">{contact.name}</p>
          <p className="text-sm text-slate-500">{contact.email}</p>
          <p className="text-sm text-slate-500">{contact.phone}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setEditing(true)}
            className="text-xs text-indigo-600 hover:underline"
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            className="text-xs text-red-500 hover:underline"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
