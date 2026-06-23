import { NextResponse } from "next/server";
import { analyzeDream } from "@/lib/deepseek";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: authData } = await supabase.auth.getUser();

  if (!authData.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let dreamId: string;
  try {
    const body = (await request.json()) as { dreamId?: unknown };
    if (typeof body.dreamId !== "string" || !body.dreamId) throw new Error();
    dreamId = body.dreamId;
  } catch {
    return NextResponse.json({ error: "Invalid dreamId" }, { status: 400 });
  }

  const { data: dream } = await supabase
    .from("dreams")
    .select("id, content")
    .eq("id", dreamId)
    .eq("user_id", authData.user.id)
    .single<{ id: string; content: string }>();

  if (!dream) return NextResponse.json({ error: "Dream not found" }, { status: 404 });

  await supabase
    .from("dreams")
    .update({ analysis_status: "pending" })
    .eq("id", dream.id);

  try {
    const analysis = await analyzeDream(dream.content);
    const { error } = await supabase
      .from("dreams")
      .update({ ...analysis, analysis_status: "completed", analyzed_at: new Date().toISOString() })
      .eq("id", dream.id);

    if (error) throw error;
    return NextResponse.json({ analysis });
  } catch (error) {
    console.error("Dream analysis failed", error);
    await supabase
      .from("dreams")
      .update({ analysis_status: "failed", analyzed_at: null })
      .eq("id", dream.id);
    return NextResponse.json({ error: "AI分析暂不可用" }, { status: 502 });
  }
}
