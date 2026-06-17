"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Chrome } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/button";

export function AuthForm() {
  const router = useRouter();
  const supabase = createClient();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const result =
      mode === "signin"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });

    setLoading(false);

    if (result.error) {
      setMessage(result.error.message);
      return;
    }

    if (mode === "signup" && !result.data.session) {
      setMessage("注册成功，请检查邮箱并完成确认。");
      return;
    }

    router.replace("/dreams");
    router.refresh();
  }

  async function signInWithGoogle() {
    setLoading(true);
    setMessage("");
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/dreams`
      }
    });
    if (error) {
      setLoading(false);
      setMessage(error.message);
    }
  }

  return (
    <div className="space-y-4">
      <Button
        type="button"
        variant="secondary"
        className="h-11 w-full rounded-2xl border-white/18 bg-white/10 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] hover:bg-white/15"
        onClick={signInWithGoogle}
        disabled={loading}
      >
        <Chrome size={16} />
        使用 Google 登录
      </Button>
      <div className="flex items-center gap-3 text-xs text-white/45">
        <span className="h-px flex-1 bg-white/12" />
        <span>或使用邮箱</span>
        <span className="h-px flex-1 bg-white/12" />
      </div>
      <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-2 rounded-2xl border border-white/12 bg-[#080B1A]/35 p-1">
        <button
          type="button"
          className={`rounded-xl px-3 py-2 text-sm font-medium transition ${
            mode === "signin" ? "bg-white/18 text-white shadow-[0_0_28px_rgba(157,187,255,0.16)]" : "text-white/58 hover:text-white"
          }`}
          onClick={() => setMode("signin")}
        >
          登录
        </button>
        <button
          type="button"
          className={`rounded-xl px-3 py-2 text-sm font-medium transition ${
            mode === "signup" ? "bg-white/18 text-white shadow-[0_0_28px_rgba(157,187,255,0.16)]" : "text-white/58 hover:text-white"
          }`}
          onClick={() => setMode("signup")}
        >
          注册
        </button>
      </div>
      <label className="block text-sm font-medium text-white/82">
        邮箱
        <input
          className="dream-field mt-2 h-11 w-full rounded-2xl border border-white/16 px-4 outline-none transition focus:border-[#9DBBFF]/70 focus:shadow-[0_0_0_4px_rgba(157,187,255,0.12)]"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </label>
      <label className="block text-sm font-medium text-white/82">
        密码
        <input
          className="dream-field mt-2 h-11 w-full rounded-2xl border border-white/16 px-4 outline-none transition focus:border-[#9DBBFF]/70 focus:shadow-[0_0_0_4px_rgba(157,187,255,0.12)]"
          type="password"
          required
          minLength={6}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </label>
      {message ? <p className="rounded-2xl border border-[#F4B8D2]/20 bg-[#F4B8D2]/12 px-4 py-3 text-sm text-[#FFD8E8]">{message}</p> : null}
      <Button
        className="h-11 w-full rounded-2xl bg-[#7C6DFF] text-white shadow-[0_14px_42px_rgba(124,109,255,0.34)] hover:bg-[#8B7DFF]"
        disabled={loading}
      >
        {loading ? "处理中..." : mode === "signin" ? "进入 DreamVault" : "创建账号"}
      </Button>
      </form>
    </div>
  );
}
