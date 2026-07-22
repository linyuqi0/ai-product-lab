import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Product Ecosystem",
  description: "AI 产品生态门户导航站",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-white text-gray-900 antialiased dark:bg-neutral-950 dark:text-gray-100">
        {children}
      </body>
    </html>
  );
}
