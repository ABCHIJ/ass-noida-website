"use client";

import { useEffect, useState } from "react";

const GROUPS = ["Office Bearers", "Advisors", "Coordinators", "Executive Members"];
const empty = { group_name: "Office Bearers", title: "", name: "", sort_order: 0 };

export default function CommitteeManager() {
  const [members, setMembers] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [busy, setBusy] = useState(false);

  async function load() {
    const res = await fetch("/api/committee");
    if (res.ok) setMembers((await res.json()).data || []);
  }
  useEffect(() => { load(); }, []);

  function reset() { setForm(empty); setEditingId(null); }

  async function save(e) {
    e.preventDefault();
    if (!form.name.trim()) return;
    setBusy(true);
    const res = await fetch("/api/committee", {
      method: editingId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingId ? { id: editingId, ...form } : form),
    });
    setBusy(false);
    if (res.ok) { reset(); load(); }
  }

  function edit(m) {
    setEditingId(m.id);
    setForm({ group_name: m.group_name, title: m.title || "", name: m.name, sort_order: m.sort_order });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function remove(id) {
    if (!confirm("Remove this member?")) return;
    await fetch(`/api/committee?id=${id}`, { method: "DELETE" });
    load();
  }

  const grouped = {};
  members.forEach((m) => { (grouped[m.group_name] = grouped[m.group_name] || []).push(m); });

  return (
    <div className="space-y-8">
      <form onSubmit={save} className="rounded-xl border border-brand-cream bg-white p-6 shadow-card">
        <h3 className="font-serif text-lg font-bold text-brand-ink">
          {editingId ? "Edit member" : "Add member"}
        </h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <label className="text-sm font-medium text-brand-ink">Group</label>
            <select
              value={form.group_name}
              onChange={(e) => setForm({ ...form, group_name: e.target.value })}
              className="mt-1 w-full rounded-lg border border-brand-cream px-3 py-2.5 outline-none focus:border-brand-red"
            >
              {GROUPS.map((g) => <option key={g}>{g}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-brand-ink">Title <span className="text-brand-ink/40">(optional)</span></label>
            <input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. President"
              className="mt-1 w-full rounded-lg border border-brand-cream px-3 py-2.5 outline-none focus:border-brand-red"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-brand-ink">Name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Full name"
              className="mt-1 w-full rounded-lg border border-brand-cream px-3 py-2.5 outline-none focus:border-brand-red"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-brand-ink">Order</label>
            <input
              type="number"
              value={form.sort_order}
              onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })}
              className="mt-1 w-full rounded-lg border border-brand-cream px-3 py-2.5 outline-none focus:border-brand-red"
            />
          </div>
        </div>
        <div className="mt-4 flex gap-3">
          <button disabled={busy} className="rounded-lg bg-brand-red px-5 py-2.5 font-semibold text-white hover:bg-brand-deep disabled:opacity-60">
            {busy ? "Saving…" : editingId ? "Update" : "Add"}
          </button>
          {editingId && (
            <button type="button" onClick={reset} className="rounded-lg border border-brand-cream px-5 py-2.5 font-medium text-brand-ink hover:bg-brand-cream">Cancel</button>
          )}
        </div>
      </form>

      <div className="space-y-6">
        {GROUPS.filter((g) => grouped[g]).map((g) => (
          <div key={g}>
            <h4 className="mb-2 font-serif font-bold text-brand-deep">{g}</h4>
            <div className="space-y-2">
              {grouped[g].sort((a, b) => a.sort_order - b.sort_order).map((m) => (
                <div key={m.id} className="flex items-center justify-between gap-4 rounded-lg border border-brand-cream bg-white p-3 shadow-card">
                  <div className="min-w-0">
                    <span className="font-medium text-brand-ink">{m.name}</span>
                    {m.title && <span className="ml-2 text-sm text-brand-red">{m.title}</span>}
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <button onClick={() => edit(m)} className="rounded-md px-3 py-1.5 text-sm font-medium text-brand-red hover:bg-brand-cream">Edit</button>
                    <button onClick={() => remove(m.id)} className="rounded-md px-3 py-1.5 text-sm font-medium text-brand-ink/60 hover:bg-brand-cream">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
