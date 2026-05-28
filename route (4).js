"use client";

import { useEffect, useState } from "react";
import Login from "@/components/admin/Login";
import PostsManager from "@/components/admin/PostsManager";
import CommitteeManager from "@/components/admin/CommitteeManager";
import MediaManager from "@/components/admin/MediaManager";

const TABS = [
  { key: "posts", label: "Announcements" },
  { key: "committee", label: "Committee" },
  { key: "media", label: "Gallery" },
];

export default function AdminPage() {
  const [authed, setAuthed] = useState(null); // null = loading
  const [tab, setTab] = useState("posts");

  useEffect(() => {
    fetch("/api/auth")
      .then((r) => r.json())
      .then((j) => setAuthed(!!j.authenticated))
      .catch(() => setAuthed(false));
  }, []);

  async function logout() {
    await fetch("/api/logout", { method: "POST" });
    setAuthed(false);
  }

  if (authed === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-brand-ink text-white/70">
        Loading…
      </div>
    );
  }

  if (!authed) return <Login onSuccess={() => setAuthed(true)} />;

  return (
    <div className="min-h-screen bg-brand-cream/50">
      <div className="brand-rule" />
      <header className="bg-brand-ink text-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Logo" className="h-10 w-10 object-contain" />
            <div>
              <p className="font-serif font-bold text-brand-gold">Admin Panel</p>
              <p className="text-xs text-white/60">Asam Sahitya Sabha, Noida Branch</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a href="/" className="rounded-md px-3 py-2 text-sm text-white/80 hover:bg-white/10">View site</a>
            <button onClick={logout} className="rounded-md bg-brand-red px-4 py-2 text-sm font-semibold hover:bg-brand-deep">
              Log out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <div className="mb-6 flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                tab === t.key
                  ? "bg-brand-red text-white shadow-card"
                  : "bg-white text-brand-ink/70 hover:bg-brand-cream"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === "posts" && <PostsManager />}
        {tab === "committee" && <CommitteeManager />}
        {tab === "media" && <MediaManager />}
      </div>
    </div>
  );
}
