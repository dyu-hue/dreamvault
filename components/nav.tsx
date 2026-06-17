import Link from "next/link";
import { redirect } from "next/navigation";
import { BookOpen, LogOut, Moon, Plus, Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/button";

async function signOut() {
  "use server";
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export async function Nav() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();

  return (
    <header className="sticky top-0 z-30 px-4 py-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-3xl border border-white/16 bg-white/10 px-4 py-3 shadow-[0_18px_60px_rgba(0,0,0,0.26),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-2xl">
        <Link href="/dreams" className="flex items-center gap-2 font-semibold text-white">
          <span className="grid size-9 place-items-center rounded-2xl border border-white/18 bg-white/14 text-white shadow-[0_0_28px_rgba(157,187,255,0.22)]">
            <Moon size={18} />
          </span>
          <span className="tracking-normal">DreamVault</span>
        </Link>
        {data.user ? (
          <nav className="flex items-center gap-2">
            <Link className="hidden items-center gap-2 rounded-2xl px-3 py-2 text-sm text-white/72 transition hover:bg-white/10 hover:text-white sm:flex" href="/dreams">
              <BookOpen size={16} />
              梦境
            </Link>
            <Link className="hidden items-center gap-2 rounded-2xl px-3 py-2 text-sm text-white/72 transition hover:bg-white/10 hover:text-white sm:flex" href="/stats">
              <Sparkles size={16} />
              统计
            </Link>
            <Link className="inline-flex h-10 items-center gap-2 rounded-2xl bg-[#7C6DFF] px-3 text-sm font-medium text-white shadow-[0_12px_34px_rgba(124,109,255,0.30)] transition hover:bg-[#8B7DFF]" href="/dreams/new">
              <Plus size={16} />
              记录
            </Link>
            <form action={signOut}>
              <Button variant="ghost" className="rounded-2xl px-3 text-white/72 hover:bg-white/10 hover:text-white" title="退出登录">
                <LogOut size={17} />
              </Button>
            </form>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
