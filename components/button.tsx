import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "danger" | "ghost";
};

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "button-motion inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-60",
        variant === "primary" && "bg-moss text-white hover:bg-[#344b39]",
        variant === "secondary" && "border border-ink/15 bg-white text-ink hover:bg-mist",
        variant === "danger" && "bg-[#b0443d] text-white hover:bg-[#8f332e]",
        variant === "ghost" && "text-ink hover:bg-ink/5",
        className
      )}
      {...props}
    />
  );
}
