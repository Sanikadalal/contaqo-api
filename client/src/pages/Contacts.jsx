import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import api from "../api/axios";
import ContactCard from "../components/ContactCard";
import Navbar from "../components/Navbar";
import toast from "react-hot-toast";

export default function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [query, setQuery] = useState("");
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  useEffect(() => {
    fetchContacts();
  }, []);

  async function fetchContacts() {
    try {
      const { data } = await api.get("/contacts");
      setContacts(data);
    } catch {
      toast.error("Failed to load contacts");
    } finally {
      setLoading(false);
    }
  }

  async function onSubmit(data) {
    try {
      const { data: newContact } = await api.post("/contacts", data);
      setContacts((prev) => [newContact, ...prev]);
      reset();
      setShowForm(false);
      toast.success("Contact added");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add contact");
    }
  }

  function handleUpdate(updated) {
    setContacts((prev) => prev.map((c) => (c._id === updated._id ? updated : c)));
  }

  function handleDelete(id) {
    setContacts((prev) => prev.filter((c) => c._id !== id));
  }

  const filtered = contacts.filter((c) => {
    const q = query.toLowerCase();
    return (
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.phone.includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">My Contacts</h1>
            {!loading && (
              <p className="text-sm text-slate-500 mt-0.5">
                {query
                  ? `${filtered.length} of ${contacts.length} contacts`
                  : `${contacts.length} ${contacts.length === 1 ? "contact" : "contacts"}`}
              </p>
            )}
          </div>
          <button
            onClick={() => setShowForm((v) => !v)}
            className="bg-indigo-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            {showForm ? "Cancel" : "+ Add Contact"}
          </button>
        </div>

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name, email or phone..."
          className="w-full border border-slate-300 rounded-lg px-4 py-2 text-sm mb-6 focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white"
        />

        {showForm && (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 mb-6 flex flex-col gap-3"
          >
            <h2 className="font-semibold text-slate-700">New Contact</h2>
            <input
              {...register("name", { required: "Name is required" })}
              placeholder="Full name"
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
            <input
              {...register("email", { required: "Email is required" })}
              placeholder="Email"
              type="email"
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
            <input
              {...register("phone", { required: "Phone is required" })}
              placeholder="Phone number"
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            {errors.phone && <p className="text-xs text-red-500">{errors.phone.message}</p>}
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-indigo-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50"
            >
              {isSubmitting ? "Saving..." : "Save Contact"}
            </button>
          </form>
        )}

        {loading ? (
          <p className="text-center text-slate-500 mt-12">Loading contacts...</p>
        ) : filtered.length === 0 ? (
          <p className="text-center text-slate-400 mt-12">
            {query ? `No contacts matching "${query}"` : "No contacts yet. Add one above."}
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {filtered.map((contact) => (
              <ContactCard
                key={contact._id}
                contact={contact}
                onUpdate={handleUpdate}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
