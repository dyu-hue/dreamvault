import { notFound } from "next/navigation";
import { DreamForm } from "@/components/dream-form";
import { createClient } from "@/lib/supabase/server";
import type { Dream } from "@/lib/types";

export default async function EditDreamPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: dream } = await supabase.from("dreams").select("*").eq("id", id).single<Dream>();

  if (!dream) notFound();

  return (
    <main className="page-enter mx-auto max-w-3xl px-4 pb-12 pt-6 sm:pt-8">
      <div className="mb-6">
        <p className="text-sm font-medium text-[#9DBBFF]">Dream Revision</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-normal text-white">编辑梦境</h1>
        <p className="mt-3 text-base leading-7 text-white/62">重新整理这段夜间记忆，让它更准确地留在档案里。</p>
      </div>
      <section className="glass-motion rounded-[28px] border border-white/18 bg-white/10 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.30),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-3xl sm:p-6">
        <DreamForm dream={dream} />
      </section>
    </main>
  );
}
