import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { supabaseAdmin } from "@/lib/supabase-admin";

export async function GET(
  request: Request,
  context: {
    params: Promise<{ token: string; applicationId: string }>;
  },
) {
  try {
    const authorization = request.headers.get("authorization") || "";
    const accessToken = authorization.startsWith("Bearer ")
      ? authorization.slice(7)
      : "";

    if (!accessToken) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 },
      );
    }

    const authClient = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      },
    );

    const { data: authData, error: authError } =
      await authClient.auth.getUser(accessToken);

    const user = authData.user;

    if (authError || !user) {
      return NextResponse.json(
        { error: "Invalid session" },
        { status: 401 },
      );
    }

    if (user.user_metadata?.account_type !== "business") {
      return NextResponse.json(
        { error: "Forbidden" },
        { status: 403 },
      );
    }

    const { token, applicationId } = await context.params;

    const { data: job, error: jobError } = await supabaseAdmin
      .from("jobs")
      .select("id")
      .eq("token", token)
      .eq("company_id", user.id)
      .maybeSingle();

    if (jobError) {
      console.error("CV job lookup:", jobError.message);
      return NextResponse.json(
        { error: "Failed to verify vacancy" },
        { status: 500 },
      );
    }

    if (!job) {
      return NextResponse.json(
        { error: "Vacancy not found" },
        { status: 404 },
      );
    }

    const { data: application, error: applicationError } =
      await supabaseAdmin
        .from("job_applications")
        .select("id, job_id, cv_path, cv_filename")
        .eq("id", applicationId)
        .eq("job_id", job.id)
        .maybeSingle();

    if (applicationError) {
      console.error("CV application lookup:", applicationError.message);
      return NextResponse.json(
        { error: "Failed to verify application" },
        { status: 500 },
      );
    }

    if (!application?.cv_path) {
      return NextResponse.json(
        { error: "CV not found" },
        { status: 404 },
      );
    }

    const { data: file, error: downloadError } =
      await supabaseAdmin.storage
        .from("job-cvs")
        .download(application.cv_path);

    if (downloadError || !file) {
      console.error("CV download:", downloadError?.message);
      return NextResponse.json(
        { error: "Failed to retrieve CV" },
        { status: 500 },
      );
    }

    const filename = (application.cv_filename || "candidate-cv.pdf")
      .replace(/[\\/"\r\n]/g, "_")
      .replace(/[^\x20-\x7E]/g, "_");

    return new Response(await file.arrayBuffer(), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename="${filename}"; filename*=UTF-8''${encodeURIComponent(application.cv_filename || "candidate-cv.pdf")}`,
        "Cache-Control": "private, no-store, max-age=0",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Manager CV endpoint:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
