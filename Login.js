import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

export const dynamic = "force-dynamic";

function guard() {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return null;
}

export async function GET() {
  const blocked = guard();
  if (blocked) return blocked;
  const db = getSupabaseAdmin();
  const { data, error } = await db
    .from("committee_members")
    .select("*")
    .order("group_name", { ascending: true })
    .order("sort_order", { ascending: true });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data });
}

export async function POST(req) {
  const blocked = guard();
  if (blocked) return blocked;
  const body = await req.json().catch(() => ({}));
  const { group_name, title, name, sort_order } = body;
  if (!group_name || !name) {
    return NextResponse.json({ error: "Group and name are required." }, { status: 400 });
  }
  const db = getSupabaseAdmin();
  const { data, error } = await db
    .from("committee_members")
    .insert({ group_name, title: title || null, name, sort_order: sort_order ?? 0 })
    .select()
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data });
}

export async function PUT(req) {
  const blocked = guard();
  if (blocked) return blocked;
  const body = await req.json().catch(() => ({}));
  const { id, group_name, title, name, sort_order } = body;
  if (!id) return NextResponse.json({ error: "Missing id." }, { status: 400 });
  const db = getSupabaseAdmin();
  const { data, error } = await db
    .from("committee_members")
    .update({ group_name, title: title || null, name, sort_order })
    .eq("id", id)
    .select()
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data });
}

export async function DELETE(req) {
  const blocked = guard();
  if (blocked) return blocked;
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id." }, { status: 400 });
  const db = getSupabaseAdmin();
  const { error } = await db.from("committee_members").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
