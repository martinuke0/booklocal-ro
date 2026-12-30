"use client";

import { useState } from "react";

const slots = ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00"];
const services = ["Consultație", "Tuns", "Service", "Masaj", "Consultanță"];

export default function DemoPage() {
  const [selectedSlot, setSelectedSlot] = useState("");
  const [booked, setBooked] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", service: services[0] });

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedSlot && form.name && form.phone) {
      setBooked(true);
    }
  };

  if (booked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-green-50">
        <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md">
          <h2 className="text-2xl font-bold text-green-700 mb-4">Rezervare confirmată!</h2>
          <p>{form.name}, te așteptăm la {selectedSlot} pentru {form.service}.</p>
          <p className="mt-4 text-sm text-gray-500">În versiunea reală primești SMS de confirmare.</p>
          <button onClick={() => setBooked(false)} className="mt-6 text-blue-600">
            Rezervă din nou
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-lg mx-auto bg-white rounded-xl shadow-md p-6">
        <h1 className="text-2xl font-bold mb-2">Demo – Salon / Clinică locală</h1>
        <p className="text-gray-600 mb-6">Alege serviciul și ora liberă.</p>

        <form onSubmit={handleBook} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Serviciu</label>
            <select
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
            >
              {services.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Ore disponibile astăzi</label>
            <div className="grid grid-cols-3 gap-2">
              {slots.map((slot) => (
                <button
                  type="button"
                  key={slot}
                  onClick={() => setSelectedSlot(slot)}
                  className={`py-2 rounded-lg border ${
                    selectedSlot === slot
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white hover:border-blue-400"
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Nume</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
              placeholder="Ion Popescu"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Telefon</label>
            <input
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
              placeholder="07xx xxx xxx"
            />
          </div>

          <button
            type="submit"
            disabled={!selectedSlot}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold disabled:opacity-50"
          >
            Confirmă rezervarea
          </button>
        </form>
      </div>
    </main>
  );
}
