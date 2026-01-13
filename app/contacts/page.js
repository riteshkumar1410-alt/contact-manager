"use client";

import { useEffect, useState } from "react";

export default function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [updateId, setUpdateId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await fetch("/api/contacts");
    const data = await res.json();
    setContacts(data);
  };

  
  const saveContact = async () => {
    if (!form.name || !form.email || !form.phone)  {
      alert("Please fill all data of contact")
      return;
    }
    if (updateId) {
      const res = await fetch("/api/contacts", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, id: updateId }),
      });

      const updated = await res.json();

      setContacts(
        contacts.map(c => (c.id === updated.id ? updated : c))
      );

      setUpdateId(null);
    } else {
      
      const res = await fetch("/api/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const newContact = await res.json();
      setContacts([...contacts, newContact]);
    }

    setForm({ name: "", email: "", phone: "" });
  };

 
  const deleteContact = async (id) => {
    await fetch("/api/contacts", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    setContacts(contacts.filter(c => c.id !== id));
  };

  
  const editContact = (contact) => {
    setForm({
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
    });
    setUpdateId(contact.id);
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Contacts</h2>

      <div className="grid gap-3 mb-6">
        <input
          type = "text"
          className="border p-2 rounded"
          placeholder="Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
        />
        <input
          type = "email"
          className="border p-2 rounded"
          placeholder="Email"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
        />
        <input
          type = "text"
          className="border p-2 rounded"
          placeholder="Phone"
          value={form.phone}
          onChange={e => setForm({ ...form, phone: e.target.value })}
        />

        <button
          onClick={saveContact}
          className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          {updateId ? "Update Contact" : "Add Contact"}
        </button>
      </div>

      <ul className="space-y-2">
        {contacts.map(a => (
          <li
            key={a.id}
            className="border p-3 rounded flex justify-between items-start"
          >
            <div>
              <span className="font-semibold">{a.name}</span>
              <div className="text-sm text-gray-600">{a.email}</div>
              <div className="text-sm text-gray-600">{a.phone}</div>
            </div>

            <div className="space-x-2">
              <button
                onClick={() => editContact(a)}
                className="text-blue-600 text-sm"
              >
                Edit
              </button>
              <button
                onClick={() => deleteContact(a.id)}
                className="text-red-600 text-sm"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
