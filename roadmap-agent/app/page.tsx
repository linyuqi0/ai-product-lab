"use client";

import { useState, FormEvent } from "react";

type PhaseConfig = {
  id: number;
  name: string;
  title: string;
  subtitle: string;
  dot: string;
  ring: string;
  text: string;
  chipText: string;
  chipBg: string;
  borderL: string;
  nodeShadow: string;
  gradient: string;
};

const PHASES: PhaseConfig[] = [
  {
    id: 1,
    name: "MVP",
    title: "Phase 1 · MVP",
    subtitle: "最小可行产品",
    dot: "bg-emerald-500",
    ring: "ring-emerald-500/30",
    text: "text-emerald-600 dark:text-emerald-400",
    chipText: "text-emerald-700 dark:text-emerald-300",
    chipBg: "bg-emerald-500/10 dark:bg-emerald-500/15",
    borderL: "border-l-emerald-500",
    nodeShadow: "shadow-emerald-500/40",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    id: 2,
    name: "Growth",
    title: "Phase 2 · Growth",
    subtitle: "增长扩张",
    dot: "bg-sky-500",
    ring: "ring-sky-500/30",
    text: "text-sky-600 dark:text-sky-400",
    chipText: "text-sky-700 dark:text-sky-300",
    chipBg: "bg-sky-500/10 dark:bg-sky-500/15",
    borderL: "border-l-sky-500",
    nodeShadow: "shadow-sky-500/40",
    gradient: "from-sky-500 to-cyan-500",
  },
  {
    id: 3,
    name: "Scale",
    title: "Phase 3 · Scale",
    subtitle: "规模扩展",
    dot: "bg-violet-500",
    ring: "ring-violet-500/30",
    text: "text-violet-600 dark:text-violet-400",
    chipText: "text-violet-700 dark:text-violet-300",
    chipBg: "bg-violet-500/10 dark:bg-violet-500/15",
    borderL: "border-l-violet-500",
    nodeShadow: "shadow-violet-500/40",
    gradient: "from-violet-500 to-fuchsia-500",
  },
  {
    id: 4,
    name: "Mature",
    title: "Phase 4 · Mature",
    subtitle: "成熟商业化",
    dot: "bg-amber-500",
    ring: "ring-amber-500/30",
    text: "text-amber-600 dark:text-amber-400",
    chipText: "text-amber-700 dark:text-amber-300",
    chipBg: "bg-amber-500/10 dark:bg-amber-500/15",
    borderL: "border-l-amber-500",
    nodeShadow: "shadow-amber-500/40",
    gradient: "from-amber-500 to-orange-500",
  },
];

const TIME_RANGES: Record<
  string,
  { total: string; ranges: [string, string, string, string] }
> = {
  "3": {
    total: "约 3 个月",
    ranges: ["第 1 个月", "第 2 个月", "第 3 个月", "第 3 个月 · 持续迭代"],
  },
  "6": {
    total: "约 6 个月",
    ranges: ["第 1 - 2 个月", "第 3 - 4 个月", "第 5 个月", "第 6 个月"],
  },
  "12": {
    total: "约 1 年",
    ranges: ["第 1 - 3 个月", "第 4 - 6 个月", "第 7 - 9 个月", "第 10 - 12 个月"],
  },
  "24": {
    total: "约 2 年",
    ranges: ["第 1 - 6 个月", "第 7 - 12 个月", "第 13 - 18 个月", "第 19 - 24 个月"],
  },
};

const DEFAULT_GOALS = [
  "核心功能验证与上线",
  "用户增长与功能完善",
  "性能优化与规模化",
  "商业化与生态构建",
];

type GeneratedPhase = {
  config: PhaseConfig;
  time: string;
  features: string[];
  goal: string;
};

type Roadmap = {
  product: string;
  phases: GeneratedPhase[];
  total: string;
};

function distributeFeatures(features: string[]): string[][] {
  const result: string[][] = [[], [], [], []];
  const list = features.filter((f) => f.trim().length > 0);
  if (list.length === 0) return result;

  if (list.length < 4) {
    list.forEach((f, i) => result[i].push(f));
    return result;
  }

  const n = list.length;
  const p1End = Math.max(1, Math.ceil(n * 0.35));
  const p2End = Math.max(p1End + 1, Math.ceil(n * 0.65));
  const p3End = Math.max(p2End + 1, Math.ceil(n * 0.85));
  result[0] = list.slice(0, p1End);
  result[1] = list.slice(p1End, p2End);
  result[2] = list.slice(p2End, p3End);
  result[3] = list.slice(p3End);
  return result;
}

export default function Home() {
  const [productName, setProductName] = useState("");
  const [productDesc, setProductDesc] = useState("");
  const [targetUsers, setTargetUsers] = useState("");
  const [coreFeatures, setCoreFeatures] = useState("");
  const [timeRange, setTimeRange] = useState("12");

  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    window.setTimeout(() => {
      const features = distributeFeatures(coreFeatures.split("\n"));
      const ranges = TIME_RANGES[timeRange];
      const phases: GeneratedPhase[] = PHASES.map((config, i) => ({
        config,
        time: ranges.ranges[i],
        features: features[i],
        goal: DEFAULT_GOALS[i],
      }));
      setRoadmap({
        product: productName.trim() || "未命名产品",
        phases,
        total: ranges.total,
      });
      setLoading(false);
    }, 650);
  };

  const inputClass =
    "w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900/60 px-4 py-2.5 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 outline-none transition focus:border-gray-900 dark:focus:border-gray-300 focus:ring-2 focus:ring-gray-900/10 dark:focus:ring-white/10";

  const labelClass =
    "mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300";

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      {/* 背景纹理 */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.4] dark:opacity-[0.25]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgb(156 163 175 / 0.35) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10">
        {/* 顶部标题 */}
        <header className="border-b border-gray-200/70 dark:border-gray-800/70 bg-white/60 dark:bg-gray-950/60 backdrop-blur">
          <div className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gray-400 dark:text-gray-500">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
              AI Roadmap Generator
            </div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl md:text-5xl">
              Roadmap Agent{" "}
              <span className="text-gray-400 dark:text-gray-600">—</span>{" "}
              <span className="bg-gradient-to-r from-emerald-500 via-sky-500 to-violet-500 bg-clip-text text-transparent">
                产品路线图AI生成器
              </span>
            </h1>
            <p className="mt-3 max-w-2xl text-base text-gray-500 dark:text-gray-400">
              输入产品信息，智能生成覆盖 MVP 到成熟期的四阶段时间轴路线图。
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-5xl px-6 py-10 sm:py-12">
          {/* 输入区域 */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/50 p-6 sm:p-8 shadow-sm"
          >
            <h2 className="mb-6 text-lg font-semibold text-gray-900 dark:text-white">
              产品信息
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label htmlFor="productName" className={labelClass}>
                  产品名称
                </label>
                <input
                  id="productName"
                  type="text"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  placeholder="例如：智能笔记应用"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-1">
                <label htmlFor="targetUsers" className={labelClass}>
                  目标用户
                </label>
                <input
                  id="targetUsers"
                  type="text"
                  value={targetUsers}
                  onChange={(e) => setTargetUsers(e.target.value)}
                  placeholder="例如：知识工作者、学生"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="productDesc" className={labelClass}>
                  产品描述
                </label>
                <textarea
                  id="productDesc"
                  value={productDesc}
                  onChange={(e) => setProductDesc(e.target.value)}
                  placeholder="简要描述产品要解决的核心问题和价值主张……"
                  rows={3}
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="coreFeatures" className={labelClass}>
                  核心功能列表{" "}
                  <span className="font-normal text-gray-400 dark:text-gray-500">
                    （每行一个功能）
                  </span>
                </label>
                <textarea
                  id="coreFeatures"
                  value={coreFeatures}
                  onChange={(e) => setCoreFeatures(e.target.value)}
                  placeholder={
                    "用户注册登录\n富文本编辑器\n多端同步\nAI 摘要生成\n团队协作\nMarkdown 导入导出"
                  }
                  rows={6}
                  className={`${inputClass} font-mono text-[13px] leading-6`}
                />
              </div>

              <div className="sm:col-span-1">
                <label htmlFor="timeRange" className={labelClass}>
                  预期时间范围
                </label>
                <select
                  id="timeRange"
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className={inputClass}
                >
                  <option value="3">约 3 个月</option>
                  <option value="6">约 6 个月</option>
                  <option value="12">约 1 年</option>
                  <option value="24">约 2 年</option>
                </select>
              </div>
            </div>

            <div className="mt-7 flex items-center gap-4">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-xl bg-gray-900 dark:bg-white px-6 py-3 text-sm font-semibold text-white dark:text-gray-900 shadow-sm transition hover:bg-gray-700 dark:hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 dark:focus:ring-white dark:focus:ring-offset-gray-900 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <svg
                      className="h-4 w-4 animate-spin"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    正在生成…
                  </>
                ) : (
                  <>
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                    </svg>
                    生成路线图
                  </>
                )}
              </button>

              {targetUsers && (
                <span className="text-sm text-gray-400 dark:text-gray-500">
                  目标用户：{targetUsers}
                </span>
              )}
            </div>
          </form>

          {/* 路线图结果 */}
          <section className="mt-12">
            {!roadmap && !loading && (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 px-6 py-16 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 dark:bg-gray-800">
                  <svg
                    className="h-7 w-7 text-gray-400 dark:text-gray-500"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </div>
                <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
                  填写产品信息后点击「生成路线图」即可查看四阶段时间轴。
                </p>
              </div>
            )}

            {roadmap && (
              <div>
                <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">
                      {roadmap.product} · 产品路线图
                    </h2>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      共 {roadmap.phases.length} 个阶段 · 总周期 {roadmap.total}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-1.5 text-xs font-medium text-gray-500 dark:text-gray-400">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    AI Generated
                  </div>
                </div>

                {/* 时间轴 */}
                <div className="relative pl-2">
                  {/* 竖直连接线 */}
                  <div
                    className="absolute left-[27px] top-3 bottom-3 w-0.5 bg-gradient-to-b from-emerald-500 via-sky-500 via-violet-500 to-amber-500"
                    aria-hidden
                  />

                  <ol className="space-y-6">
                    {roadmap.phases.map((phase, idx) => (
                      <li
                        key={phase.config.id}
                        className="relative pl-16"
                        style={{
                          animation: `fadeUp 0.5s ease-out ${idx * 0.12}s both`,
                        }}
                      >
                        {/* 节点圆点 */}
                        <div
                          className={`absolute left-0 top-1 flex h-14 w-14 items-center justify-center rounded-2xl ${phase.config.dot} text-white shadow-lg ${phase.config.nodeShadow} ring-4 ${phase.config.ring}`}
                        >
                          <span className="text-lg font-bold">
                            {phase.config.id}
                          </span>
                        </div>

                        {/* 阶段卡片 */}
                        <div
                          className={`rounded-2xl border border-l-4 ${phase.config.borderL} border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/50 p-5 shadow-sm`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                                {phase.config.title}
                              </h3>
                              <p className="text-xs text-gray-400 dark:text-gray-500">
                                {phase.config.subtitle}
                              </p>
                            </div>
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${phase.config.chipBg} ${phase.config.chipText}`}
                            >
                              <svg
                                className="h-3 w-3"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <rect x="3" y="4" width="18" height="18" rx="2" />
                                <path d="M16 2v4M8 2v4M3 10h18" />
                              </svg>
                              {phase.time}
                            </span>
                          </div>

                          <div className="mt-4 rounded-lg bg-gray-50 dark:bg-gray-800/40 px-3 py-2 text-xs font-medium text-gray-500 dark:text-gray-400">
                            阶段目标：{phase.goal}
                          </div>

                          {phase.features.length > 0 ? (
                            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                              {phase.features.map((f, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300"
                                >
                                  <svg
                                    className={`mt-0.5 h-4 w-4 flex-shrink-0 ${phase.config.text}`}
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path d="M20 6L9 17l-5-5" />
                                  </svg>
                                  <span>{f}</span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="mt-4 text-sm text-gray-400 dark:text-gray-500">
                              基于前期成果持续打磨，可在此阶段补充新功能。
                            </p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-10 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/40 p-5 text-sm text-gray-500 dark:text-gray-400">
                  <span className="font-semibold text-gray-700 dark:text-gray-300">
                    说明：
                  </span>
                  本路线图基于您输入的产品信息自动生成，功能按 35% / 30% / 20% / 15%
                  的权重分配至四个阶段，可作为团队规划参考。
                </div>
              </div>
            )}
          </section>
        </div>

        <footer className="border-t border-gray-200/70 dark:border-gray-800/70">
          <div className="mx-auto max-w-5xl px-6 py-6 text-center text-xs text-gray-400 dark:text-gray-600">
            Roadmap Agent · 静态导出示例 · Next.js 14 + TypeScript + Tailwind CSS
          </div>
        </footer>
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </main>
  );
}
