import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    return NextResponse.json(
      { connected: false, status: "missing_configuration", message: "Supabase URL or publishable key is missing from local environment configuration." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const response = await fetch(`${url.replace(/\/$/, "")}/rest/v1/`, {
      method: "GET",
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        { connected: false, status: "supabase_rejected_request", message: `Supabase responded with HTTP ${response.status}. Check the project URL and publishable key.` },
        { status: 502, headers: { "Cache-Control": "no-store" } },
      );
    }

    return NextResponse.json(
      { connected: true, status: "reachable", message: "VINTA can reach the Supabase project. Database schema and user permissions have not been configured yet." },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json(
      { connected: false, status: "network_error", message: "Could not reach Supabase. Check network access and the project URL." },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
}
