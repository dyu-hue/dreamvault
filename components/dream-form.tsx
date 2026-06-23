"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Save } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { type Dream, type DreamInput } from "@/lib/types";
import { Button } from "@/components/button";

export function DreamForm({ dream }: { dream?: Dream }) {
  const router = useRouter();
  const supabase = createClient();
  const [title, setTitle] = useState(dream?.title ?? "");
  const [content, setContent] = useState(dream?.content ?? "");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");

    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) {
      router.replace("/login");
      return;
    }

    const payload: DreamInput = {
      title: title.trim() || null,
      content: content.trim()
    };

    if (payload.content.length > 5000) {
      setSaving(false);
      setError("梦境内容不能超过 5000 字。");
      return;
    }

    const clearedAnalysis = {
      summary: null,
      emotions: [],
      keywords: [],
      insight: null,
      suggestion: null,
      analysis_status: "pending" as const,
      analyzed_at: null
    };
    const result = dream
      ? await supabase
          .from("dreams")
          .update({ ...payload, ...clearedAnalysis })
          .eq("id", dream.id)
          .select("id")
          .single<{ id: string }>()
      : await supabase
          .from("dreams")
          .insert({ ...payload, ...clearedAnalysis, user_id: userData.user.id })
          .select("id")
          .single<{ id: string }>();

    if (result.error) {
      setSaving(false);
      setError(result.error.message);
      return;
    }

    const dreamId = result.data.id;
    try {
      const response = await fetch("/api/analyze-dream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dreamId })
      });
      if (!response.ok) throw new Error("Analysis failed");
    } catch {
      await supabase.from("dreams").update({ analysis_status: "failed" }).eq("id", dreamId);
    }

    setSaving(false);
    router.push(`/dreams/${dreamId}`);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <label className="block text-sm font-medium text-white/82">
        标题
        <input
          className="dream-field mt-2 h-12 w-full rounded-2xl border border-white/16 px-4 outline-none transition focus:border-[#9DBBFF]/70 focus:shadow-[0_0_0_4px_rgba(157,187,255,0.12)]"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="可选"
        />
      </label>
      <label className="block text-sm font-medium text-white/82">
        内容
        <textarea
          className="dream-field mt-2 min-h-[360px] w-full rounded-2xl border border-white/16 px-4 py-4 leading-7 outline-none transition focus:border-[#9DBBFF]/70 focus:shadow-[0_0_0_4px_rgba(157,187,255,0.12)]"
          required
          maxLength={5000}
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="把还记得的梦境写下来。"
        />
        <span className="mt-2 block text-right text-xs text-white/45">{content.length}/5000</span>
      </label>
      {error ? <p className="rounded-2xl border border-[#F4B8D2]/20 bg-[#F4B8D2]/12 px-4 py-3 text-sm text-[#FFD8E8]">{error}</p> : null}
      <Button className="h-11 rounded-2xl bg-[#7C6DFF] px-5 text-white shadow-[0_16px_42px_rgba(124,109,255,0.34)] hover:bg-[#8B7DFF]" disabled={saving}>
        <Save size={16} />
        {saving ? "保存并分析中..." : "保存梦境"}
      </Button>
    </form>
  );
}
