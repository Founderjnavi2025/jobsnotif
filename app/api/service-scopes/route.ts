import { NextResponse } from "next/server";
import { createHash, randomBytes } from "crypto";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { validateServiceScope } from "@/lib/service-scope-engine";

export const runtime = "nodejs";

const COOKIE_NAME = "jobsnotif_scope_browser";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
const MAX_BODY_BYTES = 30_000;



function getBrowserId(request: Request): string {
  const cookie = request.headers
    .get("cookie")
    ?.split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${COOKIE_NAME}=`));

  const value = cookie?.slice(COOKIE_NAME.length + 1);

  if (value && /^[a-f0-9]{64}$/.test(value)) {
    return value;
  }

  return randomBytes(32).toString("hex");
}

function hashBrowserId(browserId: string): string {
  return createHash("sha256").update(browserId).digest("hex");
}

function attachBrowserCookie(response: NextResponse, browserId: string) {
  response.cookies.set(COOKIE_NAME, browserId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  });

  return response;
}

function isObject(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

export async function POST(request: Request) {
  const browserId = getBrowserId(request);
  const browserHash = hashBrowserId(browserId);

  try {
    const rawBody = await request.text();

    if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
      return attachBrowserCookie(
        NextResponse.json(
          { error: "Data scope terlalu besar." },
          { status: 413 }
        ),
        browserId
      );
    }

    const body = JSON.parse(rawBody);

    if (!isObject(body) || !isObject(body.answers)) {
      return attachBrowserCookie(
        NextResponse.json(
          { error: "Format jawaban scope tidak valid." },
          { status: 400 }
        ),
        browserId
      );
    }

    const serviceId =
      typeof body.service_id === "string"
        ? body.service_id.trim()
        : "";

    const categoryId =
      typeof body.category_id === "string"
        ? body.category_id.trim()
        : "";

    if (
      !/^[a-z0-9_-]{2,80}$/i.test(serviceId) ||
      !/^[a-z0-9_-]{2,80}$/i.test(categoryId)
    ) {
      return attachBrowserCookie(
        NextResponse.json(
          { error: "Kategori atau layanan tidak valid." },
          { status: 400 }
        ),
        browserId
      );
    }

    const validation = validateServiceScope(
      categoryId,
      serviceId,
      body.answers
    );

    if (!validation.valid) {
      return attachBrowserCookie(
        NextResponse.json(
          {
            error: "Data scope belum memenuhi aturan layanan.",
            code: "SCOPE_VALIDATION_FAILED",
            errors: validation.errors,
          },
          { status: 422 }
        ),
        browserId
      );
    }

    const publicData = {
      category_id: categoryId,
      service_id: serviceId,
      answers: validation.publicData,
      perlu_survei: validation.surveyRequired,
    };

    const privateData = validation.privateData;

    const { data, error } = await supabaseAdmin.rpc(
      "create_public_service_scope",
      {
        p_browser_hash: browserHash,
        p_public_data: publicData,
        p_private_data: privateData,
      }
    );

    if (error) {
      if (error.message.includes("DAILY_SCOPE_LIMIT")) {
        return attachBrowserCookie(
          NextResponse.json(
            {
              error: "Batas pembuatan scope hari ini sudah tercapai.",
              code: "DAILY_SCOPE_LIMIT",
              daily_limit: 2,
            },
            { status: 429 }
          ),
          browserId
        );
      }

      console.error("Scope creation failed:", error.message);

      return attachBrowserCookie(
        NextResponse.json(
          { error: "Scope belum berhasil disimpan." },
          { status: 500 }
        ),
        browserId
      );
    }

    const created = Array.isArray(data) ? data[0] : data;

    if (!created?.scope_id) {
      return attachBrowserCookie(
        NextResponse.json(
          { error: "Respons penyimpanan scope tidak valid." },
          { status: 500 }
        ),
        browserId
      );
    }

    return attachBrowserCookie(
      NextResponse.json({
        success: true,
        scope: {
          id: created.scope_id,
          status: created.scope_status,
          created_at: created.scope_created_at,
        },
        remaining_today: created.remaining_today,
      }),
      browserId
    );
  } catch (error) {
    console.error("Scope API error:", error);

    return attachBrowserCookie(
      NextResponse.json(
        { error: "Permintaan tidak valid." },
        { status: 400 }
      ),
      browserId
    );
  }
}

export async function GET(request: Request) {
  const browserId = getBrowserId(request);
  const browserHash = hashBrowserId(browserId);

  const { data, error } = await supabaseAdmin
    .from("service_scopes")
    .select(
      "id,public_data,private_data,status,consent_status,created_at,updated_at"
    )
    .eq("browser_hash", browserHash)
    .order("created_at", { ascending: false })
    .limit(30);

  if (error) {
    console.error("Scope history failed:", error.message);

    return attachBrowserCookie(
      NextResponse.json(
        { error: "Riwayat scope belum dapat dimuat." },
        { status: 500 }
      ),
      browserId
    );
  }

  return attachBrowserCookie(
    NextResponse.json({
      success: true,
      scopes: data ?? [],
    }),
    browserId
  );
}
