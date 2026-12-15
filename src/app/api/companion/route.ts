import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  generateCompanionReply,
  validateCompanionRequest,
} from "@/lib/ai/provider";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Sign in to use the companion." }, { status: 401 });
    }

    const parsed = validateCompanionRequest(await request.json());
    const reply = await generateCompanionReply(parsed);

    if (!reply) {
      return NextResponse.json(
        { error: "The companion returned an empty response." },
        { status: 502 },
      );
    }

    return NextResponse.json({ reply });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json({ error: "Please provide a valid message." }, { status: 400 });
    }

    return NextResponse.json(
      { error: "The companion is unavailable. No personal changes were made." },
      { status: 503 },
    );
  }
}
