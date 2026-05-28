"use client";

import { useState } from "react";

export default function Login({ onSuccess }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    setLoading(false);
    if (res.ok) {
      onSuccess();
    } else {
      const j = await res.json().catch(() => ({}));
      setError(j.error || "Login failed.");
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-ink px-4">
      <div className="brand-rule absolute inset-x-0 top-0" />
      <form
        onSubmit={submit}
        className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-soft"
      >
        <img src="/logo.png" alt="Logo" className="mx-auto h-16 w-16 object-contain" />
        <h1 className="mt-4 text-center font-serif text-xl font-bold text-brand-ink">
          Admin Panel
        </h1>
        <p className="mt-1 text-center text-sm text-brand-ink/60">
          Asam Sahitya Sabha, Noida Branch
        </p>

        <label className="mt-6 block text-sm font-medium text-brand-ink">
          Password
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoFocus
          className="mt-1 w-full rounded-lg border border-brand-cream bg-brand-cream/40 px-3 py-2.5 outline-none focus:border-brand-red"
          placeholder="Enter admin password"
        />
        {error && <p className="mt-2 text-sm text-brand-red">{error}</p>}

        <button
          disabled={loading}
          className="mt-5 w-full rounded-lg bg-brand-red py-2.5 font-semibold text-white transition hover:bg-brand-deep disabled:opacity-60"
        >
          {loading ? "Signing in…" : "Sign In"}
        </button>
        <a href="/" className="mt-4 block text-center text-sm text-brand-ink/50 hover:text-brand-red">
          ← Back to website
        </a>
      </form>
    </div>
  );
}
