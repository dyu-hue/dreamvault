import Link from "next/link";
import type { ReactNode } from "react";
import { Archive, CalendarDays, Flame, Library, Plus, Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { calculateDreamStats } from "@/lib/dreams";
import { dreamPreview, dreamTitle, type Dream } from "@/lib/types";
import { Button } from "@/components/button";

export default async function DreamsPage() {
  const supabase = await createClient();
  const { data: dreams = [] } = await supabase
    .from("dreams")
    .select("*")
    .order("created_at", { ascending: false })
    .returns<Dream[]>();

  const stats = calculateDreamStats(dreams ?? []);
  const today = new Date().toISOString().slice(0, 10);
  const hasToday = (dreams ?? []).some((dream) => dream.created_at.slice(0, 10) === today);
  const recentDreams = (dreams ?? []).slice(0, 5);

  return (
    <main className="page-enter mx-auto max-w-6xl px-4 pb-12 pt-6 sm:pt-8">
      <section className="mb-6 rounded-[28px] border border-white/18 bg-white/10 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.30),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-3xl sm:p-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/10 px-3 py-1 text-sm font-medium text-white/70">
            <Sparkles size={15} />
            {hasToday ? "今日已记录" : "今日尚未记录"}
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-normal text-white sm:text-5xl">梦境档案馆</h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-white/64">保存醒来后仍闪烁的片段，把它们归档成只属于你的夜间收藏。</p>
        </div>
        <Link href="/dreams/new">
          <Button className="h-11 rounded-2xl bg-[#7C6DFF] px-5 text-white shadow-[0_16px_42px_rgba(124,109,255,0.34)] hover:bg-[#8B7DFF]">
            <Plus size={16} />
            记录梦境
          </Button>
        </Link>
        </div>
      </section>

      <section className="mb-8 grid gap-3 sm:grid-cols-3">
        <Stat icon={<Archive size={18} />} label="总梦境数" value={`${stats.total}`} tone="text-white" />
        <Stat icon={<Flame size={18} />} label="连续记录天数" value={`${stats.currentStreak}天`} tone="text-[#9DBBFF]" />
        <Stat icon={<CalendarDays size={18} />} label="最长连续记录天数" value={`${stats.longestStreak}天`} tone="text-[#C7BEFF]" />
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="inline-flex items-center gap-2 text-lg font-semibold text-white">
            <Library size={19} />
            最近梦境
          </h2>
          <Link className="text-sm font-medium text-[#9DBBFF] transition hover:text-white" href="/timeline">查看时间轴</Link>
        </div>
        <DreamList dreams={recentDreams} />
      </section>
    </main>
  );
}

function Stat({ icon, label, value, tone }: { icon: ReactNode; label: string; value: string; tone: string }) {
  return (
    <div className="glass-motion rounded-[24px] border border-white/16 bg-white/10 p-5 shadow-[0_18px_54px_rgba(0,0,0,0.24),inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-2xl">
      <div className="mb-4 grid size-10 place-items-center rounded-2xl border border-white/14 bg-white/10 text-white/72">{icon}</div>
      <p className="text-sm text-white/56">{label}</p>
      <p className={`mt-2 text-3xl font-semibold ${tone}`}>{value}</p>
    </div>
  );
}

function DreamList({ dreams }: { dreams: Dream[] }) {
  if (dreams.length === 0) {
    return <div className="rounded-[24px] border border-dashed border-white/20 bg-white/8 p-8 text-center text-white/58 backdrop-blur-2xl">你的第一段梦境还在等待归档。</div>;
  }

  return (
    <div className="space-y-3">
      {dreams.map((dream) => (
        <Link key={dream.id} href={`/dreams/${dream.id}`} className="glass-motion block rounded-[24px] border border-white/14 bg-white/10 p-5 shadow-[0_18px_54px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl hover:border-[#9DBBFF]/45 hover:bg-white/14">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="font-semibold text-white">{dreamTitle(dream)}</h3>
            <time className="text-sm text-white/46">{new Date(dream.created_at).toLocaleString("zh-CN")}</time>
          </div>
          <p className="mt-3 leading-7 text-white/64">{dreamPreview(dream.content)}</p>
        </Link>
      ))}
    </div>
  );
}
