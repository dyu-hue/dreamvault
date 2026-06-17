import Link from "next/link";
import { Clock3 } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { dreamPreview, dreamTitle, type Dream } from "@/lib/types";

export default async function TimelinePage() {
  const supabase = await createClient();
  const { data: dreams = [] } = await supabase
    .from("dreams")
    .select("*")
    .order("created_at", { ascending: false })
    .returns<Dream[]>();

  return (
    <main className="page-enter mx-auto max-w-4xl px-4 pb-12 pt-6 sm:pt-8">
      <section className="glass-motion mb-6 rounded-[28px] border border-white/18 bg-white/10 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.30),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-3xl sm:p-8">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/10 px-3 py-1 text-sm font-medium text-white/70">
          <Clock3 size={15} />
          Dream Timeline
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-normal text-white sm:text-5xl">时间轴</h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-white/64">按时间回看你的梦境档案，像翻阅夜晚留下的索引。</p>
      </section>
      <div className="space-y-3">
        {(dreams ?? []).map((dream) => (
          <Link key={dream.id} href={`/dreams/${dream.id}`} className="glass-motion block rounded-[24px] border border-white/14 bg-white/10 p-5 shadow-[0_18px_54px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl hover:border-[#9DBBFF]/45 hover:bg-white/14">
            <time className="text-sm text-white/46">{new Date(dream.created_at).toLocaleString("zh-CN")}</time>
            <h2 className="mt-2 font-semibold text-white">{dreamTitle(dream)}</h2>
            <p className="mt-2 leading-7 text-white/64">{dreamPreview(dream.content)}</p>
          </Link>
        ))}
        {(dreams ?? []).length === 0 ? <div className="rounded-[24px] border border-dashed border-white/20 bg-white/8 p-8 text-center text-white/58 backdrop-blur-2xl">还没有梦境记录。</div> : null}
      </div>
    </main>
  );
}
