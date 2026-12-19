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
    // The Auth health endpoint is suitable for checking that the project URL
    // and publishable key are accepted. The PostgREST root/OpenAPI endpoint
    // may require a secret key and is not a valid publishable-key test.
    const response = await fetch(`${url.replace(/\/$/, "")}/auth/v1/health`, {
      method: "GET",
      headers: { apikey: key },
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        { connected: false, status: "supabase_auth_rejected_request", message: `Supabase Auth health check returned HTTP ${response.status}. Verify the project URL and publishable key.` },
        { status: 502, headers: { "Cache-Control": "no-store" } },
      );
    }

    return NextResponse.json(
      { connected: true, status: "auth_api_reachable", message: "Supabase Auth accepts the project publishable key. Database access and table permissions still need a separate RLS-protected query test." },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json(
      { connected: false, status: "network_error", message: "Could not reach Supabase. Check network access and the project URL." },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
}
