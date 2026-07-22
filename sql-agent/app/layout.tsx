import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SQL Agent - SQL查询AI生成器",
  description: "智能SQL查询生成工具，支持MySQL/PostgreSQL/SQLite",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="dark">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
