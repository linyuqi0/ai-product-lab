import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Toolkit - 在线工具集",
  description: "AI Toolkit 在线工具集，提供 Prompt 优化、SQL 格式化、Mermaid 图表、Markdown 转换、JSON 格式化、正则表达式等常用开发工具",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
