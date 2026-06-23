import type { ReactNode } from "react";
import { Heart, Orbit, PenLine, Tags } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import type { Dream } from "@/lib/types";

type InsightDream = Pick<Dream, "created_at" | "content" | "emotions" | "keywords" | "analysis_status">;

function topValues(records: InsightDream[], field: "emotions" | "keywords") {
  const counts = new Map<string, number>();
  records.forEach((record) => {
    if (record.analysis_status !== "completed") return;
    (record[field] ?? []).forEach((value) => counts.set(value, (counts.get(value) ?? 0) + 1));
  });
  return Array.from(counts.entries())
    .sort(([a, aCount], [b, bCount]) => bCount - aCount || a.localeCompare(b, "zh-CN"))
    .slice(0, 10);
}

function formatDate(value?: string) {
  if (!value) return "暂无记录";
  return new Date(value).toISOString().slice(0, 10);
}

export default async function StatsPage() {
  const supabase = await createClient();
  const { data: dreams = [] } = await supabase
    .from("dreams")
    .select("created_at, content, emotions, keywords, analysis_status")
    .order("created_at", { ascending: true })
    .returns<InsightDream[]>();

  const records = dreams ?? [];
  const totalRecords = records.length;
  const totalWords = records.reduce((sum, dream) => sum + dream.content.trim().length, 0);
  const averageWords = totalRecords > 0 ? Math.round(totalWords / totalRecords) : 0;
  const latestRecordAt = records[records.length - 1]?.created_at;
  const topEmotions = topValues(records, "emotions");
  const topKeywords = topValues(records, "keywords");
  const analyzedRecords = records.filter((record) => record.analysis_status === "completed").length;

  return (
    <main className="page-enter mx-auto max-w-6xl px-4 pb-12 pt-6 sm:pt-8">
      <section className="glass-motion mb-6 rounded-[28px] border border-white/18 bg-white/10 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.30),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-3xl sm:p-8">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/10 px-3 py-1 text-sm font-medium text-white/70">
          <Orbit size={15} />
          洞察中心
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-normal text-white sm:text-5xl">梦境洞察</h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-white/64">从真实梦境分析中，回看你的记录节奏、常见情绪与反复出现的关键词。</p>
      </section>

      <section className="grid gap-4">
        <GlassCard icon={<PenLine size={20} />} eyebrow="记录节奏" title="写作习惯">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Metric label="总记录数" value={`${totalRecords}`} />
            <Metric label="总字数" value={`${totalWords}`} />
            <Metric label="平均每篇字数" value={`${averageWords}`} />
            <Metric label="最近一次记录时间" value={formatDate(latestRecordAt)} />
          </div>
        </GlassCard>

        <GlassCard icon={<Heart size={20} />} eyebrow="情绪图谱" title="高频情绪" aside={<AnalysisCount count={analyzedRecords} />}>
          <FrequencyList values={topEmotions} empty="完成 AI 分析后，这里会显示你的高频情绪。" />
        </GlassCard>

        <GlassCard icon={<Tags size={20} />} eyebrow="梦境线索" title="高频关键词" aside={<AnalysisCount count={analyzedRecords} />}>
          <FrequencyList values={topKeywords} empty="完成 AI 分析后，这里会显示你的高频关键词。" />
        </GlassCard>
      </section>
    </main>
  );
}

function AnalysisCount({ count }: { count: number }) {
  return <span className="rounded-full border border-[#9DBBFF]/24 bg-[#9DBBFF]/12 px-3 py-1 text-xs font-medium text-[#CFE0FF]">基于 {count} 篇分析</span>;
}

function FrequencyList({ values, empty }: { values: Array<[string, number]>; empty: string }) {
  if (values.length === 0) return <p className="text-sm leading-6 text-white/52">{empty}</p>;
  return (
    <div className="flex flex-wrap gap-2">
      {values.map(([value, count]) => (
        <span key={value} className="rounded-full border border-white/14 bg-white/10 px-3 py-1.5 text-sm text-white/72">
          {value} <span className="ml-1 text-[#9DBBFF]">×{count}</span>
        </span>
      ))}
    </div>
  );
}

function GlassCard({
  icon,
  eyebrow,
  title,
  aside,
  children
}: {
  icon: ReactNode;
  eyebrow: string;
  title: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="glass-motion rounded-[24px] border border-white/16 bg-white/10 p-6 shadow-[0_18px_54px_rgba(0,0,0,0.24),inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-2xl sm:p-7">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="grid size-11 place-items-center rounded-2xl border border-white/14 bg-white/10 text-white/72 shadow-[0_0_30px_rgba(157,187,255,0.12)]">{icon}</div>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/42">{eyebrow}</p>
            <h2 className="mt-1 text-2xl font-semibold text-white">{title}</h2>
          </div>
        </div>
        {aside}
      </div>
      {children}
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/12 bg-[#080B1A]/36 p-4">
      <p className="text-sm text-white/52">{label}</p>
      <p className="mt-2 break-words text-2xl font-semibold text-white">{value}</p>
    </div>
  );
}
