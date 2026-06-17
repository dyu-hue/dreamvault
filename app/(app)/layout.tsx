import { redirect } from "next/navigation";
import { Nav } from "@/components/nav";
import { createClient } from "@/lib/supabase/server";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();

  if (!data.user) redirect("/login");

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#080B1A] text-[#F8FAFF]">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(157,187,255,0.28),transparent_30%),radial-gradient(circle_at_82%_10%,rgba(124,109,255,0.30),transparent_28%),radial-gradient(circle_at_52%_95%,rgba(244,184,210,0.16),transparent_34%),linear-gradient(135deg,#080B1A_0%,#111936_52%,#17122C_100%)]" />
      <div className="pointer-events-none fixed inset-0 opacity-35 [background-image:radial-gradient(rgba(255,255,255,0.58)_1px,transparent_1px)] [background-size:44px_44px]" />
      <div className="relative z-10">
        <Nav />
        {children}
      </div>
    </div>
  );
}
