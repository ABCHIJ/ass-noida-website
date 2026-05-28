"use client";

import { useEffect, useState } from "react";

export default function PostsManager() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [pinned, setPinned] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [busy, setBusy] = useState(false);

  async function load() {
    const res = await fetch("/api/posts");
    if (res.ok) setPosts((await res.json()).data || []);
  }
  useEffect(() => { load(); }, []);

  function reset() {
    setTitle(""); setBody(""); setPinned(false); setEditingId(null);
  }

  async function save(e) {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    setBusy(true);
    const payload = { title, body, pinned };
    const res = await fetch("/api/posts", {
      method: editingId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingId ? { id: editingId, ...payload } : payload),
    });
    setBusy(false);
    if (res.ok) { reset(); load(); }
  }

  function edit(p) {
    setEditingId(p.id); setTitle(p.title); setBody(p.body); setPinned(p.pinned);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function remove(id) {
    if (!confirm("Delete this announcement?")) return;
    await fetch(`/api/posts?id=${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className="space-y-8">
      <form onSubmit={save} className="rounded-xl border border-brand-cream bg-white p-6 shadow-card">
        <h3 className="font-serif text-lg font-bold text-brand-ink">
          {editingId ? "Edit announcement" : "New announcement"}
        </h3>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="mt-4 w-full rounded-lg border border-brand-cream px-3 py-2.5 outline-none focus:border-brand-red"
        />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write the notice or news here…"
          rows={5}
          className="mt-3 w-full rounded-lg border border-brand-cream px-3 py-2.5 outline-none focus:border-brand-red"
        />
        <label className="mt-3 flex items-center gap-2 text-sm text-brand-ink">
          <input type="checkbox" checked={pinned} onChange={(e) => setPinned(e.target.checked)} />
          Pin to top
        </label>
        <div className="mt-4 flex gap-3">
          <button disabled={busy} className="rounded-lg bg-brand-red px-5 py-2.5 font-semibold text-white hover:bg-brand-deep disabled:opacity-60">
            {busy ? "Saving…" : editingId ? "Update" : "Publish"}
          </button>
          {editingId && (
            <button type="button" onClick={reset} className="rounded-lg border border-brand-cream px-5 py-2.5 font-medium text-brand-ink hover:bg-brand-cream">
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="space-y-3">
        {posts.length === 0 && <p className="text-brand-ink/50">No announcements yet.</p>}
        {posts.map((p) => (
          <div key={p.id} className="flex items-start justify-between gap-4 rounded-xl border border-brand-cream bg-white p-4 shadow-card">
            <div className="min-w-0">
              <p className="font-semibold text-brand-ink">
                {p.pinned && <span className="mr-2 text-xs text-brand-gold">★</span>}
                {p.title}
              </p>
              <p className="mt-1 line-clamp-2 text-sm text-brand-ink/60">{p.body}</p>
            </div>
            <div className="flex shrink-0 gap-2">
              <button onClick={() => edit(p)} className="rounded-md px-3 py-1.5 text-sm font-medium text-brand-red hover:bg-brand-cream">Edit</button>
              <button onClick={() => remove(p.id)} className="rounded-md px-3 py-1.5 text-sm font-medium text-brand-ink/60 hover:bg-brand-cream">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
