import { DreamForm } from "@/components/dream-form";

export default function NewDreamPage() {
  return (
    <main className="page-enter mx-auto max-w-3xl px-4 pb-12 pt-6 sm:pt-8">
      <div className="mb-6">
        <p className="text-sm font-medium text-[#9DBBFF]">Dream Entry</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-normal text-white">记录梦境</h1>
        <p className="mt-3 text-base leading-7 text-white/62">把醒来后还停留的画面写下来，归入你的私人档案馆。</p>
      </div>
      <section className="glass-motion rounded-[28px] border border-white/18 bg-white/10 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.30),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-3xl sm:p-6">
        <DreamForm />
      </section>
    </main>
  );
}
