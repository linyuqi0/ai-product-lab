"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type FormState = {
  productName: string;
  productDescription: string;
  targetUsers: string;
  coreFeatures: string;
  techConstraints: string;
};

type Feature = { id: string; name: string; desc: string };

type Doc = {
  title: string;
  version: string;
  date: string;
  status: string;
  overview: string;
  users: string[];
  features: Feature[];
  nfrs: string[];
  milestones: { id: string; name: string; goal: string; eta: string }[];
  acceptance: { feature: string; criteria: string[] }[];
};

const SAMPLE: FormState = {
  productName: "潮汐 · 专注力协作工具",
  productDescription:
    "一款面向远程团队的深度协作工具，将任务管理、文档协同与专注力计时融合为一体。通过可视化的专注节奏与轻量协作，帮助分布式团队在异步工作模式下保持对齐与心流。",
  targetUsers:
    "5-30 人的远程产品/设计团队\n需要深度专注但又被频繁打断的知识工作者\n采用异步协作流程的初创公司",
  coreFeatures:
    "专注舱：基于番茄节奏的多人协作计时，支持加入与旁观\n任务流：以看板+时间线双视图组织工作\n协同文档：实时协作编辑与评论锚点\n专注报告：个人与团队的周度心流分析\n智能提醒：基于日程与任务的低打扰通知策略",
  techConstraints:
    "首屏加载 < 1.5s（4G 网络）\n核心交互在弱网下可离线可用\n数据需支持端到端加密\n前端框架 React 18 + TypeScript\n后端需水平可扩展，支持多区域部署",
};

const SECTION_LABELS = {
  productName: "产品名称",
  productDescription: "产品描述",
  targetUsers: "目标用户",
  coreFeatures: "核心功能（每行一项）",
  techConstraints: "技术约束",
} as const;

function parseLines(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
}

function splitFeatureLine(line: string): Feature {
  // 支持 "名称：描述" / "名称:描述" / "名称 - 描述"
  const m = line.match(/^([^:：\-—–]+?)\s*[:：\-—–]\s*(.+)$/);
  if (m) {
    return { id: "", name: m[1].trim(), desc: m[2].trim() };
  }
  return { id: "", name: line, desc: "" };
}

function pad(n: number) {
  return n < 10 ? `0${n}` : `${n}`;
}

function addWeeks(date: Date, weeks: number) {
  const d = new Date(date);
  d.setDate(d.getDate() + weeks * 7);
  return d;
}

function fmtDate(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function buildDoc(form: FormState): Doc {
  const now = new Date();
  const features = parseLines(form.coreFeatures).map(splitFeatureLine);
  features.forEach((f, i) => (f.id = `FR-${pad(i + 1)}`));
  const nfrs = parseLines(form.techConstraints);
  const users = parseLines(form.targetUsers);

  const milestones = [
    { id: "M1", name: "原型与核心验证", goal: "完成专注舱与任务流 MVP，验证核心协作闭环", eta: fmtDate(addWeeks(now, 3)) },
    { id: "M2", name: "功能完善", goal: "补齐协同文档与专注报告，打通数据链路", eta: fmtDate(addWeeks(now, 7)) },
    { id: "M3", name: "性能与体验优化", goal: "达成性能与离线约束，完成端到端加密", eta: fmtDate(addWeeks(now, 11)) },
    { id: "M4", name: "公开测试与发布", goal: "灰度发布、收集反馈并迭代至 GA", eta: fmtDate(addWeeks(now, 15)) },
  ];

  const acceptance = features.map((f) => ({
    feature: f.name,
    criteria: [
      `用户可完成「${f.name}」的完整使用路径且无阻断性错误`,
      f.desc
        ? `满足预期：${f.desc}`
        : `「${f.name}」在弱网与离线场景下表现符合预期`,
      `提供可观测的使用数据埋点与异常监控`,
    ],
  }));

  return {
    title: form.productName.trim() || "未命名产品",
    version: "v1.0",
    date: fmtDate(now),
    status: "草案 / Draft",
    overview: form.productDescription.trim(),
    users,
    features,
    nfrs,
    milestones,
    acceptance,
  };
}

function toMarkdown(doc: Doc): string {
  const lines: string[] = [];
  lines.push(`# 产品需求文档：${doc.title}`);
  lines.push("");
  lines.push(`> 版本 ${doc.version} · 生成于 ${doc.date} · 状态：${doc.status}`);
  lines.push("");
  lines.push("## 1. 概述");
  lines.push("");
  lines.push(doc.overview || "_（待补充产品描述）_");
  lines.push("");
  lines.push("## 2. 目标用户与场景");
  lines.push("");
  if (doc.users.length) {
    doc.users.forEach((u) => lines.push(`- ${u}`));
  } else {
    lines.push("_（待补充目标用户）_");
  }
  lines.push("");
  lines.push("## 3. 功能需求");
  lines.push("");
  if (doc.features.length) {
    lines.push("| 编号 | 功能 | 描述 |");
    lines.push("| --- | --- | --- |");
    doc.features.forEach((f) => {
      lines.push(`| ${f.id} | ${f.name} | ${f.desc || "—"} |`);
    });
  } else {
    lines.push("_（待补充核心功能）_");
  }
  lines.push("");
  lines.push("### 3.1 验收标准");
  lines.push("");
  doc.acceptance.forEach((a) => {
    lines.push(`**${a.feature}**`);
    a.criteria.forEach((c) => lines.push(`- [ ] ${c}`));
    lines.push("");
  });
  lines.push("## 4. 非功能需求");
  lines.push("");
  if (doc.nfrs.length) {
    doc.nfrs.forEach((n, i) => lines.push(`- NFR-${pad(i + 1)}：${n}`));
  } else {
    lines.push("_（待补充技术约束）_");
  }
  lines.push("");
  lines.push("## 5. 里程碑建议");
  lines.push("");
  doc.milestones.forEach((m) => {
    lines.push(`- **${m.id} · ${m.name}**（目标：${m.eta}）`);
    lines.push(`  - ${m.goal}`);
  });
  lines.push("");
  lines.push("---");
  lines.push("");
  lines.push("_本文档由 PRD Generator 自动生成，仅作参考。_");
  return lines.join("\n");
}

const inputBase =
  "w-full rounded-xl border bg-[var(--bg-elev)] px-3.5 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--muted)]/60 outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20";

export default function Home() {
  const [form, setForm] = useState<FormState>(SAMPLE);
  const [doc, setDoc] = useState<Doc | null>(null);
  const [markdown, setMarkdown] = useState("");
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [dark, setDark] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  // 同步初始主题（layout 内联脚本已先行设置，避免闪烁）
  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* ignore */
    }
  };

  const handleGenerate = () => {
    setGenerating(true);
    setCopied(false);
    window.setTimeout(() => {
      const built = buildDoc(form);
      setDoc(built);
      setMarkdown(toMarkdown(built));
      setGenerating(false);
    }, 350);
  };

  // 首次加载用示例数据生成一份预览
  useEffect(() => {
    const built = buildDoc(SAMPLE);
    setDoc(built);
    setMarkdown(toMarkdown(built));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCopy = async () => {
    if (!markdown) return;
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // 回退方案
      const ta = document.createElement("textarea");
      ta.value = markdown;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      } catch {
        /* ignore */
      }
      document.body.removeChild(ta);
    }
  };

  const handleDownload = () => {
    if (!markdown) return;
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const safeName =
      (doc?.title || "prd").replace(/[\\/:*?"<>|]+/g, "_").trim() || "prd";
    a.href = url;
    a.download = `PRD-${safeName}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const featureCount = useMemo(
    () => parseLines(form.coreFeatures).length,
    [form.coreFeatures]
  );

  return (
    <div className="relative z-10 min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)] font-serif text-lg font-semibold text-white shadow-sm">
              P
            </div>
            <div className="leading-tight">
              <h1 className="font-serif text-lg font-semibold tracking-tight text-[var(--fg)] sm:text-xl">
                PRD Generator
              </h1>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
                产品需求文档生成器
              </p>
            </div>
          </div>
          <button
            onClick={toggleTheme}
            aria-label={dark ? "切换到浅色模式" : "切换到深色模式"}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-elev)] text-[var(--fg)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            {dark ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:py-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Form */}
          <section className="lg:col-span-5 xl:col-span-4">
            <div className="lg:sticky lg:top-24">
              <div className="mb-4 flex items-baseline justify-between">
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-[var(--fg)]">
                  编辑需求
                </h2>
                <span className="text-xs text-[var(--muted)]">
                  {featureCount} 项功能
                </span>
              </div>

              <div className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)]/60 p-5 shadow-sm">
                <Field label={SECTION_LABELS.productName}>
                  <input
                    type="text"
                    value={form.productName}
                    onChange={(e) => handleField("productName", e.target.value)}
                    placeholder="例如：潮汐 · 专注力协作工具"
                    className={inputBase}
                  />
                </Field>

                <Field label={SECTION_LABELS.productDescription}>
                  <textarea
                    value={form.productDescription}
                    onChange={(e) => handleField("productDescription", e.target.value)}
                    rows={4}
                    placeholder="一句话说明产品要解决什么问题、核心价值主张…"
                    className={`${inputBase} resize-y leading-relaxed`}
                  />
                </Field>

                <Field label={SECTION_LABELS.targetUsers}>
                  <textarea
                    value={form.targetUsers}
                    onChange={(e) => handleField("targetUsers", e.target.value)}
                    rows={3}
                    placeholder={"每行一类目标用户，可附场景\n例如：远程团队的产品经理"}
                    className={`${inputBase} resize-y leading-relaxed`}
                  />
                </Field>

                <Field label={SECTION_LABELS.coreFeatures}>
                  <textarea
                    value={form.coreFeatures}
                    onChange={(e) => handleField("coreFeatures", e.target.value)}
                    rows={5}
                    placeholder={"每行一项功能，可用「名称：描述」格式\n专注舱：多人协作计时"}
                    className={`${inputBase} resize-y leading-relaxed`}
                  />
                </Field>

                <Field label={SECTION_LABELS.techConstraints}>
                  <textarea
                    value={form.techConstraints}
                    onChange={(e) => handleField("techConstraints", e.target.value)}
                    rows={4}
                    placeholder={"性能、安全、技术栈等约束\n例如：首屏 < 1.5s"}
                    className={`${inputBase} resize-y leading-relaxed`}
                  />
                </Field>

                <button
                  onClick={handleGenerate}
                  disabled={generating}
                  className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-medium text-white shadow-sm transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {generating ? (
                    <>
                      <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                        <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8v3a5 5 0 00-5 5H4z" />
                      </svg>
                      正在生成…
                    </>
                  ) : (
                    <>
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 3l1.5 3.5L10 8l-3.5 1.5L5 13l-1.5-3.5L0 8l3.5-1.5L5 3z" transform="translate(2 2)" />
                        <path d="M19 14l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2z" />
                      </svg>
                      生成 PRD
                    </>
                  )}
                </button>
              </div>

              <p className="mt-3 px-1 text-xs leading-relaxed text-[var(--muted)]">
                提示：在浏览器本地组装文档，不会上传任何数据。
              </p>
            </div>
          </section>

          {/* Result */}
          <section className="lg:col-span-7 xl:col-span-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-[var(--fg)]">
                  文档预览
                </h2>
                <p className="mt-0.5 text-xs text-[var(--muted)]">
                  支持复制为 Markdown 或下载 .md 文件
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  disabled={!doc}
                  className="flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elev)] px-3 py-2 text-xs font-medium text-[var(--fg)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {copied ? (
                    <>
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                      已复制
                    </>
                  ) : (
                    <>
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="9" y="9" width="11" height="11" rx="2" />
                        <path d="M5 15V5a2 2 0 012-2h10" />
                      </svg>
                      复制
                    </>
                  )}
                </button>
                <button
                  onClick={handleDownload}
                  disabled={!doc}
                  className="flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elev)] px-3 py-2 text-xs font-medium text-[var(--fg)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                    <path d="M7 10l5 5 5-5" />
                    <path d="M12 15V3" />
                  </svg>
                  下载
                </button>
              </div>
            </div>

            <div
              ref={resultRef}
              className="min-h-[60vh] rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)] p-6 shadow-sm sm:p-9"
            >
              {doc ? (
                <DocView doc={doc} />
              ) : (
                <div className="flex h-full min-h-[50vh] flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-dashed border-[var(--border)] text-[var(--muted)]">
                    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                      <path d="M14 2v6h6" />
                    </svg>
                  </div>
                  <p className="font-serif text-lg text-[var(--fg)]">暂无文档</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    填写左侧表单并点击「生成 PRD」
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>
      </main>

      <footer className="mx-auto max-w-7xl px-5 pb-10 pt-4 sm:px-8">
        <p className="text-center text-xs text-[var(--muted)]">
          PRD Generator · 基于表单输入在本地组装产品需求文档
        </p>
      </footer>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
        {label}
      </span>
      {children}
    </label>
  );
}

function SectionTitle({ num, title }: { num: string; title: string }) {
  return (
    <h3 className="mb-3 mt-7 flex items-center gap-2.5 first:mt-0">
      <span className="font-serif text-sm font-semibold text-[var(--accent)]">
        {num}
      </span>
      <span className="font-serif text-lg font-semibold tracking-tight text-[var(--fg)]">
        {title}
      </span>
    </h3>
  );
}

function DocView({ doc }: { doc: Doc }) {
  return (
    <article className="text-[var(--fg)]">
      {/* Title block */}
      <header className="border-b border-[var(--border)] pb-6">
        <p className="mb-2 text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
          产品需求文档 · PRD
        </p>
        <h2 className="font-serif text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
          {doc.title}
        </h2>
        <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-1.5 text-xs text-[var(--muted)]">
          <div className="flex gap-1.5">
            <dt>版本</dt>
            <dd className="font-medium text-[var(--fg)]">{doc.version}</dd>
          </div>
          <div className="flex gap-1.5">
            <dt>日期</dt>
            <dd className="font-medium text-[var(--fg)]">{doc.date}</dd>
          </div>
          <div className="flex gap-1.5">
            <dt>状态</dt>
            <dd className="font-medium text-[var(--fg)]">{doc.status}</dd>
          </div>
        </dl>
      </header>

      {/* 1. 概述 */}
      <section>
        <SectionTitle num="01" title="概述" />
        <p className="text-sm leading-7 text-[var(--fg)]/90">
          {doc.overview || "（待补充产品描述）"}
        </p>
      </section>

      {/* 2. 目标用户 */}
      <section>
        <SectionTitle num="02" title="目标用户与场景" />
        {doc.users.length ? (
          <ul className="space-y-2">
            {doc.users.map((u, i) => (
              <li key={i} className="flex gap-2.5 text-sm leading-7 text-[var(--fg)]/90">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                <span>{u}</span>
              </li>
            ))}
          </ul>
        ) : (
          <Empty />
        )}
      </section>

      {/* 3. 功能需求 */}
      <section>
        <SectionTitle num="03" title="功能需求" />
        {doc.features.length ? (
          <div className="overflow-hidden rounded-xl border border-[var(--border)]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[var(--bg)]/60 text-[11px] uppercase tracking-wider text-[var(--muted)]">
                  <th className="w-20 px-4 py-2.5 font-medium">编号</th>
                  <th className="px-4 py-2.5 font-medium">功能</th>
                  <th className="px-4 py-2.5 font-medium">描述</th>
                </tr>
              </thead>
              <tbody>
                {doc.features.map((f, i) => (
                  <tr
                    key={f.id}
                    className={i % 2 ? "bg-[var(--bg)]/30" : ""}
                  >
                    <td className="px-4 py-3 align-top font-mono text-xs text-[var(--accent)]">
                      {f.id}
                    </td>
                    <td className="px-4 py-3 align-top font-medium text-[var(--fg)]">
                      {f.name}
                    </td>
                    <td className="px-4 py-3 align-top text-[var(--muted)]">
                      {f.desc || "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <Empty />
        )}

        {/* 3.1 验收标准 */}
        {doc.acceptance.length > 0 && (
          <div className="mt-5">
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
              3.1 验收标准
            </h4>
            <div className="space-y-4">
              {doc.acceptance.map((a, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg)]/30 p-3.5"
                >
                  <p className="mb-2 text-sm font-medium text-[var(--fg)]">
                    {a.feature}
                  </p>
                  <ul className="space-y-1.5">
                    {a.criteria.map((c, j) => (
                      <li
                        key={j}
                        className="flex gap-2 text-xs leading-6 text-[var(--fg)]/80"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]/70" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 4. 非功能需求 */}
      <section>
        <SectionTitle num="04" title="非功能需求" />
        {doc.nfrs.length ? (
          <ul className="space-y-2">
            {doc.nfrs.map((n, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-sm leading-7 text-[var(--fg)]/90"
              >
                <span className="mt-0.5 inline-block shrink-0 rounded-md bg-[var(--accent)]/12 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent)]">
                  NFR-{pad(i + 1)}
                </span>
                <span>{n}</span>
              </li>
            ))}
          </ul>
        ) : (
          <Empty />
        )}
      </section>

      {/* 5. 里程碑 */}
      <section>
        <SectionTitle num="05" title="里程碑建议" />
        <ol className="relative space-y-5 border-l border-[var(--border)] pl-6">
          {doc.milestones.map((m) => (
            <li key={m.id} className="relative">
              <span className="absolute -left-[1.6rem] top-1.5 flex h-3 w-3 items-center justify-center">
                <span className="h-3 w-3 rounded-full border-2 border-[var(--accent)] bg-[var(--bg-elev)]" />
              </span>
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                  {m.id}
                </span>
                <span className="font-serif text-base font-semibold text-[var(--fg)]">
                  {m.name}
                </span>
                <span className="text-xs text-[var(--muted)]">
                  目标：{m.eta}
                </span>
              </div>
              <p className="mt-1 text-sm leading-6 text-[var(--fg)]/80">
                {m.goal}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <footer className="mt-8 border-t border-[var(--border)] pt-4">
        <p className="text-xs italic text-[var(--muted)]">
          本文档由 PRD Generator 自动生成，仅作参考。
        </p>
      </footer>
    </article>
  );
}

function Empty() {
  return (
    <p className="text-sm italic text-[var(--muted)]">（待补充）</p>
  );
}
