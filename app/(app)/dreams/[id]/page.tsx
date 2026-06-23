import Link from "next/link";
import { notFound } from "next/navigation";
import { Brain, Edit, Heart, Lightbulb, ScrollText, Sparkles, Tags } from "lucide-react";
import { Button } from "@/components/button";
import { DeleteDreamButton } from "@/components/delete-dream-button";
import { createClient } from "@/lib/supabase/server";
import { dreamTitle, type Dream } from "@/lib/types";

export default async function DreamDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: dream } = await supabase.from("dreams").select("*").eq("id", id).single<Dream>();

  if (!dream) notFound();

  return (
    <main className="page-enter mx-auto max-w-3xl px-4 pb-12 pt-6 sm:pt-8">
      <article className="glass-motion rounded-[28px] border border-white/18 bg-white/10 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.30),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-3xl sm:p-8">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/10 px-3 py-1 text-sm font-medium text-white/70">
              <ScrollText size={15} />
              Dream Record
            </p>
            <time className="mt-4 block text-sm text-white/46">{new Date(dream.created_at).toLocaleString("zh-CN")}</time>
            <h1 className="mt-2 text-4xl font-semibold tracking-normal text-white">{dreamTitle(dream)}</h1>
          </div>
          <div className="flex gap-2">
            <Link href={`/dreams/${dream.id}/edit`}>
              <Button variant="secondary" className="rounded-2xl border-white/18 bg-white/10 text-white hover:bg-white/15">
                <Edit size={16} />
                编辑
              </Button>
            </Link>
            <DeleteDreamButton id={dream.id} />
          </div>
        </div>
        <section>
          <h2 className="mb-3 text-sm font-medium uppercase tracking-[0.16em] text-white/45">梦境原文</h2>
          <div className="rounded-[24px] border border-white/12 bg-[#080B1A]/48 p-5 whitespace-pre-wrap leading-8 text-white/78">{dream.content}</div>
        </section>

        <section className="mt-6">
          <h2 className="mb-3 inline-flex items-center gap-2 text-xl font-semibold text-white">
            <Sparkles size={19} className="text-[#C7BEFF]" />
            AI 梦境分析
          </h2>
          {dream.analysis_status === "completed" ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <AnalysisCard icon={<ScrollText size={18} />} title="梦境摘要" className="sm:col-span-2">
                <p>{dream.summary}</p>
              </AnalysisCard>
              <AnalysisCard icon={<Heart size={18} />} title="情绪标签">
                <TagList values={dream.emotions ?? []} />
              </AnalysisCard>
              <AnalysisCard icon={<Tags size={18} />} title="关键词">
                <TagList values={dream.keywords ?? []} />
              </AnalysisCard>
              <AnalysisCard icon={<Brain size={18} />} title="温和洞察" className="sm:col-span-2">
                <p>{dream.insight}</p>
              </AnalysisCard>
              <AnalysisCard icon={<Lightbulb size={18} />} title="觉察建议" className="sm:col-span-2">
                <p>{dream.suggestion}</p>
              </AnalysisCard>
            </div>
          ) : (
            <div className="rounded-[24px] border border-[#F4B8D2]/20 bg-[#F4B8D2]/10 px-5 py-4 text-sm text-[#FFD8E8]">
              {dream.analysis_status === "pending" ? "AI 正在分析这段梦境…" : "AI分析暂不可用"}
            </div>
          )}
        </section>
      </article>
    </main>
  );
}

function AnalysisCard({
  icon,
  title,
  className = "",
  children
}: {
  icon: React.ReactNode;
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`rounded-[22px] border border-white/12 bg-white/[0.07] p-5 ${className}`}>
      <h3 className="mb-3 flex items-center gap-2 text-sm font-medium text-[#CFE0FF]">{icon}{title}</h3>
      <div className="leading-7 text-white/72">{children}</div>
    </div>
  );
}

function TagList({ values }: { values: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {values.map((value) => (
        <span key={value} className="rounded-full border border-[#9DBBFF]/22 bg-[#9DBBFF]/10 px-3 py-1 text-sm text-[#D8E5FF]">{value}</span>
      ))}
    </div>
  );
}
