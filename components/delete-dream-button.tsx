"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/button";
import { createClient } from "@/lib/supabase/client";

export function DeleteDreamButton({ id }: { id: string }) {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);

  async function onDelete() {
    if (!confirm("确定删除这条梦境记录吗？")) return;
    setLoading(true);
    await supabase.from("dreams").delete().eq("id", id);
    router.push("/dreams");
    router.refresh();
  }

  return (
    <Button type="button" variant="danger" className="rounded-2xl border border-[#F4B8D2]/20 bg-[#F4B8D2]/14 text-[#FFD8E8] hover:bg-[#F4B8D2]/22" onClick={onDelete} disabled={loading}>
      <Trash2 size={16} />
      删除
    </Button>
  );
}
