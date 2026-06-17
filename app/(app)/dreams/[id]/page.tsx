import Link from "next/link";
import { notFound } from "next/navigation";
import { Edit, ScrollText } from "lucide-react";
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
        <div className="rounded-[24px] border border-white/12 bg-[#080B1A]/48 p-5 whitespace-pre-wrap leading-8 text-white/78">{dream.content}</div>
      </article>
    </main>
  );
}
