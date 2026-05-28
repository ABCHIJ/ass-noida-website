"use client";

import { useEffect, useRef, useState } from "react";

export default function MediaManager() {
  const [items, setItems] = useState([]);
  const [caption, setCaption] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef(null);

  async function load() {
    const res = await fetch("/api/media");
    if (res.ok) setItems((await res.json()).data || []);
  }
  useEffect(() => { load(); }, []);

  async function upload(e) {
    e.preventDefault();
    setError("");
    const file = fileRef.current?.files?.[0];
    if (!file) { setError("Please choose an image."); return; }
    setBusy(true);
    const fd = new FormData();
    fd.append("file", file);
    fd.append("caption", caption);
    const res = await fetch("/api/media", { method: "POST", body: fd });
    setBusy(false);
    if (res.ok) {
      setCaption("");
      if (fileRef.current) fileRef.current.value = "";
      load();
    } else {
      const j = await res.json().catch(() => ({}));
      setError(j.error || "Upload failed.");
    }
  }

  async function remove(id) {
    if (!confirm("Delete this photo?")) return;
    await fetch(`/api/media?id=${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className="space-y-8">
      <form onSubmit={upload} className="rounded-xl border border-brand-cream bg-white p-6 shadow-card">
        <h3 className="font-serif text-lg font-bold text-brand-ink">Upload photo</h3>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="mt-4 block w-full text-sm text-brand-ink file:mr-3 file:rounded-lg file:border-0 file:bg-brand-red file:px-4 file:py-2 file:font-semibold file:text-white hover:file:bg-brand-deep"
        />
        <input
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="Caption (optional)"
          className="mt-3 w-full rounded-lg border border-brand-cream px-3 py-2.5 outline-none focus:border-brand-red"
        />
        {error && <p className="mt-2 text-sm text-brand-red">{error}</p>}
        <button disabled={busy} className="mt-4 rounded-lg bg-brand-red px-5 py-2.5 font-semibold text-white hover:bg-brand-deep disabled:opacity-60">
          {busy ? "Uploading…" : "Upload"}
        </button>
      </form>

      {items.length === 0 ? (
        <p className="text-brand-ink/50">No photos yet.</p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((img) => (
            <div key={img.id} className="group relative aspect-square overflow-hidden rounded-xl bg-brand-cream shadow-card">
              <img src={img.url} alt={img.caption || ""} className="h-full w-full object-cover" />
              <button
                onClick={() => remove(img.id)}
                className="absolute right-2 top-2 rounded-full bg-black/60 px-2 py-1 text-xs font-semibold text-white opacity-0 transition group-hover:opacity-100"
              >
                Delete
              </button>
              {img.caption && (
                <span className="absolute inset-x-0 bottom-0 truncate bg-gradient-to-t from-black/70 to-transparent px-2 py-1 text-xs text-white">
                  {img.caption}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
