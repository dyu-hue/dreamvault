import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DreamVault",
  description: "梦境记录应用 MVP"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
