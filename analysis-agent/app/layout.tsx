import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Analysis Agent - 数据分析AI助手",
  description: "输入数据描述与分析目标，智能生成数据概览、关键洞察、行动建议与趋势解读。",
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-[#f6f5f1] text-neutral-900 dark:bg-[#0a0d14] dark:text-neutral-100 antialiased transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
