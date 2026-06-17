import { redirect } from "next/navigation";
import { Moon, Sparkles } from "lucide-react";
import { AuthForm } from "@/components/auth-form";
import { createClient } from "@/lib/supabase/server";

export default async function LoginPage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();

  if (data.user) redirect("/dreams");

  return (
    <main className="relative grid min-h-screen overflow-hidden bg-[#080B1A] px-4 py-10 text-[#F8FAFF] sm:px-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(157,187,255,0.32),transparent_32%),radial-gradient(circle_at_78%_16%,rgba(124,109,255,0.34),transparent_30%),radial-gradient(circle_at_50%_92%,rgba(244,184,210,0.20),transparent_34%),linear-gradient(135deg,#080B1A_0%,#111936_48%,#17122C_100%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-50 [background-image:radial-gradient(rgba(255,255,255,0.65)_1px,transparent_1px)] [background-size:42px_42px]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.10),transparent_18%,rgba(255,255,255,0.04))]" />

      <section className="page-enter glass-motion relative z-10 m-auto w-full max-w-md rounded-[28px] border border-white/20 bg-white/10 p-6 shadow-[0_28px_90px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.24)] backdrop-blur-3xl sm:p-7">
        <div className="mb-7 flex items-center gap-4">
          <span className="grid size-12 place-items-center rounded-2xl border border-white/20 bg-white/15 text-white shadow-[0_0_36px_rgba(157,187,255,0.28)]">
            <Moon size={23} />
          </span>
          <div>
            <div className="mb-1 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-white/50">
              <Sparkles size={13} />
              Dream Archive
            </div>
            <h1 className="text-3xl font-semibold tracking-normal text-white">DreamVault</h1>
            <p className="mt-1 text-sm leading-6 text-white/68">你的私人梦境档案馆。</p>
          </div>
        </div>
        <AuthForm />
      </section>
    </main>
  );
}
