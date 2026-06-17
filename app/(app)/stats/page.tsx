import type { ReactNode } from "react";
import { Archive, CalendarDays, Flame, Orbit } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { calculateDreamStats } from "@/lib/dreams";
import type { Dream } from "@/lib/types";

export default async function StatsPage() {
  const supabase = await createClient();
  const { data: dreams = [] } = await supabase.from("dreams").select("created_at").returns<Dream[]>();
  const stats = calculateDreamStats(dreams ?? []);

  return (
    <main className="mx-auto max-w-5xl px-4 pb-12 pt-6 sm:pt-8">
      <section className="mb-6 rounded-[28px] border border-white/18 bg-white/10 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.30),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-3xl sm:p-8">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/10 px-3 py-1 text-sm font-medium text-white/70">
          <Orbit size={15} />
          Dream Metrics
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-normal text-white sm:text-5xl">梦境统计</h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-white/64">查看你的梦境馆藏规模，以及记录习惯留下的轨迹。</p>
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        <Stat icon={<Archive size={20} />} label="总梦境数" value={`${stats.total}`} tone="text-white" />
        <Stat icon={<Flame size={20} />} label="连续记录天数" value={`${stats.currentStreak}天`} tone="text-[#9DBBFF]" />
        <Stat icon={<CalendarDays size={20} />} label="最长连续记录天数" value={`${stats.longestStreak}天`} tone="text-[#C7BEFF]" />
      </section>
    </main>
  );
}

function Stat({ icon, label, value, tone }: { icon: ReactNode; label: string; value: string; tone: string }) {
  return (
    <div className="rounded-[26px] border border-white/16 bg-white/10 p-6 shadow-[0_18px_54px_rgba(0,0,0,0.24),inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-2xl">
      <div className="mb-6 grid size-12 place-items-center rounded-2xl border border-white/14 bg-white/10 text-white/72 shadow-[0_0_30px_rgba(157,187,255,0.12)]">{icon}</div>
      <p className="text-sm text-white/56">{label}</p>
      <p className={`mt-3 text-4xl font-semibold ${tone}`}>{value}</p>
    </div>
  );
}
