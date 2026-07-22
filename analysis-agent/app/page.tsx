"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

/* ----------------------------- Types ----------------------------- */
type Theme = "light" | "dark";

interface Metric {
  label: string;
  value: string;
  note: string;
  trend: "up" | "down" | "flat";
}

interface Insight {
  id: number;
  tag: string;
  title: string;
  detail: string;
}

interface Recommendation {
  id: number;
  priority: "高" | "中" | "低";
  title: string;
  detail: string;
}

interface TrendPhase {
  phase: string;
  description: string;
}

interface AnalysisResult {
  overview: {
    recordCount: string;
    dimensions: string[];
    timeRange: string;
    completeness: string;
    metrics: Metric[];
  };
  insights: Insight[];
  recommendations: Recommendation[];
  trend: {
    summary: string;
    phases: TrendPhase[];
  };
}

interface Preset {
  name: string;
  emoji: string;
  dataDesc: string;
  goal: string;
  dims: string;
}

/* --------------------------- Presets ----------------------------- */
const PRESETS: Preset[] = [
  {
    name: "电商销售分析",
    emoji: "🛒",
    dataDesc:
      "某电商平台近 12 个月的订单交易、商品品类与用户行为日志数据，包含订单金额、下单时间、用户地区、购买渠道等字段。",
    goal: "找出销售增长的核心驱动因素，定位转化漏斗中的流失节点，并提出可落地的提升方案。",
    dims: "时间, 品类, 地区, 渠道",
  },
  {
    name: "用户留存分析",
    emoji: "👥",
    dataDesc:
      "一款移动应用的用户活跃日志与留存埋点数据，覆盖注册、首次使用、回访、付费等关键行为节点。",
    goal: "评估次日 / 7 日 / 30 日留存表现，识别影响留存的关键因素并给出提升策略。",
    dims: "注册渠道, 应用版本, 活跃度, 付费状态",
  },
  {
    name: "营销活动复盘",
    emoji: "📣",
    dataDesc:
      "多渠道广告投放与转化的汇总数据，包含投放渠道、素材类型、预算消耗、点击与转化等指标。",
    goal: "评估各渠道 ROI 与素材效果，为下一轮预算分配提供数据依据。",
    dims: "渠道, 素材, 时段, 预算",
  },
];

/* ----------------------- Analysis generator ----------------------- */
function hashString(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h << 5) - h + s.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

function formatNumber(n: number): string {
  return n.toLocaleString("zh-CN");
}

function pick<T>(arr: T[], seed: number, offset = 0): T {
  return arr[(seed + offset) % arr.length];
}

function generateAnalysis(
  dataDesc: string,
  goal: string,
  dimsInput: string
): AnalysisResult {
  const desc = dataDesc.trim() || "业务运营数据集";
  const goalText = goal.trim() || "整体业务表现评估与优化方向";

  const dims = dimsInput
    .split(/[,，、\n]+/)
    .map((d) => d.trim())
    .filter(Boolean);
  const finalDims = dims.length > 0 ? dims : ["时间周期", "地区分布", "用户渠道"];

  const seed = hashString(desc + goalText + dimsInput);

  const baseRecords = 8400 + (seed % 92000);
  const growthPct = 12 + (seed % 24);
  const completeness = (96 + (seed % 39) / 10).toFixed(1);

  const insightTags = ["趋势", "异常", "结构", "对比", "相关性"];
  const recPriorities: Recommendation["priority"][] = ["高", "中", "高", "中", "低"];

  const insights: Insight[] = [
    {
      id: 1,
      tag: pick(insightTags, seed, 0),
      title: `${pick(finalDims, seed, 0) || "主维度"}驱动了 ${growthPct}% 的核心增长`,
      detail: `围绕「${goalText.slice(0, 18)}」展开分析发现，${finalDims[0] || "主维度"}的领先贡献度最为显著，且与整体目标呈强正相关，是当前阶段最值得放大的杠杆点。`,
    },
    {
      id: 2,
      tag: pick(insightTags, seed, 1),
      title: `在 ${pick(finalDims, seed, 1) || "次要维度"} 上存在结构性短板`,
      detail: `${pick(finalDims, seed, 1) || "次要维度"}的渗透率与均值差距明显，部分细分区间贡献低于基线 18%，提示存在未被充分覆盖的人群或场景。`,
    },
    {
      id: 3,
      tag: pick(insightTags, seed, 2),
      title: `约 ${(seed % 5) + 2}% 的样本偏离正常波动区间`,
      detail: `结合描述「${desc.slice(0, 20)}」可以判断，这部分异常并非纯随机噪声，而是与特定时段和渠道组合高度耦合，需进一步定向排查。`,
    },
    {
      id: 4,
      tag: pick(insightTags, seed, 3),
      title: `${finalDims[finalDims.length - 1] || "尾部维度"}与目标指标呈负相关`,
      detail: `当 ${finalDims[finalDims.length - 1] || "尾部维度"}上升时，转化效率出现回落，提示在规模化扩张中边际收益正在递减，需要重新校准投入结构。`,
    },
  ];

  const recommendations: Recommendation[] = [
    {
      id: 1,
      priority: recPriorities[0],
      title: `优先放大 ${finalDims[0] || "高贡献维度"} 的优势`,
      detail: `针对贡献最高的 ${finalDims[0] || "维度"}增加 20%-30% 资源倾斜，同步建立周维度监控看板，确保增长动能可持续。`,
    },
    {
      id: 2,
      priority: recPriorities[1],
      title: `补齐 ${pick(finalDims, seed, 1) || "短板维度"} 的覆盖缺口`,
      detail: `围绕 ${pick(finalDims, seed, 1) || "短板维度"}设计专项触达策略，结合分群画像做差异化运营，预期可拉升整体均值 8% 以上。`,
    },
    {
      id: 3,
      priority: recPriorities[2],
      title: `建立异常自动归因机制`,
      detail: `对偏离区间样本配置自动告警与归因链路，将异常定位耗时从天级压缩到小时级，降低潜在损失。`,
    },
    {
      id: 4,
      priority: recPriorities[3],
      title: `动态调整 ${finalDims[finalDims.length - 1] || "尾部维度"} 的投入`,
      detail: `引入边际收益曲线评估，对回报递减区间设阈值熔断，把释放出的预算重新分配到高杠杆维度上。`,
    },
  ];

  return {
    overview: {
      recordCount: formatNumber(baseRecords),
      dimensions: finalDims,
      timeRange: "近 12 个月",
      completeness: `${completeness}%`,
      metrics: [
        {
          label: "核心指标同比",
          value: `+${growthPct}%`,
          note: "高于行业基线",
          trend: "up",
        },
        {
          label: "波动幅度",
          value: "σ 6.2%",
          note: "整体稳定",
          trend: "flat",
        },
        {
          label: "异常值占比",
          value: `${(seed % 5) + 2}%`,
          note: "需定向排查",
          trend: "down",
        },
        {
          label: "数据完整度",
          value: `${completeness}%`,
          note: "质量良好",
          trend: "up",
        },
      ],
    },
    insights,
    recommendations,
    trend: {
      summary: `从时间维度观察，「${desc.slice(0, 16)}」整体呈先扬后稳的走势：前期受 ${finalDims[0] || "主维度"}拉动快速爬升，中期进入平台整理，末期在 ${pick(finalDims, seed, 1) || "次维度"}修复带动下出现二次抬头信号。结合「${goalText.slice(0, 14)}」的目标定位，下一阶段的关键在于把结构性短板转化为新的增长曲线。`,
      phases: [
        {
          phase: "启动期 (Q1)",
          description: `${finalDims[0] || "主维度"}贡献集中释放，核心指标环比抬升 ${growthPct - 4}%，处于快速爬坡阶段。`,
        },
        {
          phase: "平台期 (Q2-Q3)",
          description: `增速边际放缓，进入结构整理，${pick(finalDims, seed, 1) || "次维度"}表现疲软拖累整体均值。`,
        },
        {
          phase: "回暖期 (Q4)",
          description: `短板修复信号出现，尾部指标率先反弹，呈现二次抬头趋势，具备延续到下一周期的动能。`,
        },
      ],
    },
  };
}

function formatResultForCopy(
  inputs: { dataDesc: string; goal: string; dims: string },
  r: AnalysisResult
): string {
  const lines: string[] = [];
  lines.push("# Analysis Agent 分析报告");
  lines.push("");
  lines.push(`## 数据描述\n${inputs.dataDesc}`);
  lines.push(`\n## 分析目标\n${inputs.goal}`);
  lines.push(`\n## 关注维度\n${inputs.dims}`);
  lines.push("");
  lines.push("## 数据概览");
  lines.push(`- 记录总数：${r.overview.recordCount}`);
  lines.push(`- 时间范围：${r.overview.timeRange}`);
  lines.push(`- 数据完整度：${r.overview.completeness}`);
  lines.push(`- 分析维度：${r.overview.dimensions.join("、")}`);
  r.overview.metrics.forEach((m) => {
    lines.push(`- ${m.label}：${m.value}（${m.note}）`);
  });
  lines.push("");
  lines.push("## 关键洞察");
  r.insights.forEach((i, idx) => {
    lines.push(`${idx + 1}. [${i.tag}] ${i.title}`);
    lines.push(`   ${i.detail}`);
  });
  lines.push("");
  lines.push("## 分析建议");
  r.recommendations.forEach((rec, idx) => {
    lines.push(`${idx + 1}. [优先级：${rec.priority}] ${rec.title}`);
    lines.push(`   ${rec.detail}`);
  });
  lines.push("");
  lines.push("## 数据趋势");
  lines.push(r.trend.summary);
  r.trend.phases.forEach((p) => {
    lines.push(`- ${p.phase}：${p.description}`);
  });
  lines.push("");
  lines.push("> 本报告由 Analysis Agent 数据分析AI助手 生成");
  return lines.join("\n");
}

/* --------------------------- Icons ------------------------------- */
function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M12 2.5v2.4M12 19.1v2.4M4.6 4.6l1.7 1.7M17.7 17.7l1.7 1.7M2.5 12h2.4M19.1 12h2.4M4.6 19.4l1.7-1.7M17.7 6.3l1.7-1.7"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M20 13.2A8 8 0 1 1 10.8 4 6.3 6.3 0 0 0 20 13.2Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
      <rect x="9" y="9" width="11" height="11" rx="2.4" stroke="currentColor" strokeWidth="1.6" />
      <path d="M5 15V6a2 2 0 0 1 2-2h9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
      <path d="M5 12.5l4.2 4.2L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6L12 3Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* --------------------------- Page -------------------------------- */
export default function Home() {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  const [dataDesc, setDataDesc] = useState("");
  const [goal, setGoal] = useState("");
  const [dims, setDims] = useState("");

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMounted(true);
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      const root = document.documentElement;
      if (next === "dark") root.classList.add("dark");
      else root.classList.remove("dark");
      try {
        localStorage.setItem("theme", next);
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const canAnalyze = useMemo(
    () => dataDesc.trim().length > 0 || goal.trim().length > 0,
    [dataDesc, goal]
  );

  const handleAnalyze = useCallback(() => {
    if (!canAnalyze) return;
    setLoading(true);
    setResult(null);
    window.setTimeout(() => {
      const r = generateAnalysis(dataDesc, goal, dims);
      setResult(r);
      setLoading(false);
    }, 850);
  }, [canAnalyze, dataDesc, goal, dims]);

  const handlePreset = useCallback((p: Preset) => {
    setDataDesc(p.dataDesc);
    setGoal(p.goal);
    setDims(p.dims);
  }, []);

  const handleCopy = useCallback(async () => {
    if (!result) return;
    const text = formatResultForCopy({ dataDesc, goal, dims }, result);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  }, [result, dataDesc, goal, dims]);

  const priorityStyle: Record<Recommendation["priority"], string> = {
    高: "bg-rose-500/10 text-rose-600 dark:text-rose-300 ring-rose-500/30",
    中: "bg-amber-500/10 text-amber-600 dark:text-amber-300 ring-amber-500/30",
    低: "bg-sky-500/10 text-sky-600 dark:text-sky-300 ring-sky-500/30",
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Background layers */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="grid-bg mask-fade absolute inset-0" />
        <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-br from-amber-300/25 via-orange-200/15 to-transparent blur-3xl dark:from-amber-500/15 dark:via-orange-600/10 dark:to-transparent" />
        <div className="absolute right-0 top-1/3 h-[420px] w-[420px] rounded-full bg-emerald-300/15 blur-3xl dark:bg-emerald-500/10" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-neutral-200/60 bg-[#f6f5f1]/80 backdrop-blur-xl dark:border-white/5 dark:bg-[#0a0d14]/80">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg shadow-amber-500/25">
              <SparkIcon />
            </div>
            <div className="leading-tight">
              <div className="font-mono-stack text-[13px] font-semibold tracking-tight">
                Analysis<span className="text-amber-500">·</span>Agent
              </div>
              <div className="text-[11px] text-neutral-500 dark:text-neutral-400">
                数据分析AI助手
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="切换主题"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-neutral-200 bg-white/60 text-neutral-700 transition hover:bg-white hover:text-amber-600 dark:border-white/10 dark:bg-white/5 dark:text-neutral-300 dark:hover:bg-white/10 dark:hover:text-amber-300"
          >
            {mounted && theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 pb-24 pt-12 sm:px-8 sm:pt-16">
        {/* Hero */}
        <section className="animate-fade-in">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/5 px-3 py-1 text-[11px] font-medium text-amber-700 dark:text-amber-300">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            AI 驱动 · 即时洞察
          </div>
          <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">
            Analysis Agent
            <span className="block bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 bg-clip-text text-transparent dark:from-amber-300 dark:via-orange-300 dark:to-rose-300">
              数据分析AI助手
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-300">
            描述你的数据与目标，智能生成数据概览、关键洞察、行动建议与趋势解读，
            把"看数据"变成"用数据"。
          </p>
        </section>

        {/* Input panel */}
        <section className="mt-10 animate-fade-up rounded-3xl border border-neutral-200/80 bg-white/70 p-6 shadow-xl shadow-neutral-300/20 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.03] dark:shadow-black/30 sm:p-8">
          <div className="mb-5 flex items-center gap-2">
            <span className="font-mono-stack text-xs font-semibold text-neutral-400 dark:text-neutral-500">
              01 · 输入
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-neutral-200 to-transparent dark:from-white/10" />
          </div>

          <div className="grid gap-5">
            <Field label="数据描述" hint="描述数据来源、字段与时间范围">
              <textarea
                value={dataDesc}
                onChange={(e) => setDataDesc(e.target.value)}
                placeholder="例如：某电商平台近 12 个月的订单与用户行为数据，包含金额、地区、渠道等字段…"
                rows={3}
                className="w-full resize-none rounded-xl border border-neutral-200 bg-white/70 px-4 py-3 text-[14px] leading-relaxed text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30 dark:border-white/10 dark:bg-black/20 dark:text-neutral-100 dark:placeholder:text-neutral-500"
              />
            </Field>

            <Field label="分析目标" hint="你希望从数据中得到什么结论">
              <textarea
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="例如：找出销售增长驱动因素，定位转化漏斗流失点…"
                rows={2}
                className="w-full resize-none rounded-xl border border-neutral-200 bg-white/70 px-4 py-3 text-[14px] leading-relaxed text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30 dark:border-white/10 dark:bg-black/20 dark:text-neutral-100 dark:placeholder:text-neutral-500"
              />
            </Field>

            <Field label="关注的维度" hint="用逗号分隔多个维度">
              <input
                type="text"
                value={dims}
                onChange={(e) => setDims(e.target.value)}
                placeholder="时间, 品类, 地区, 渠道"
                className="w-full rounded-xl border border-neutral-200 bg-white/70 px-4 py-3 text-[14px] text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30 dark:border-white/10 dark:bg-black/20 dark:text-neutral-100 dark:placeholder:text-neutral-500"
              />
            </Field>
          </div>

          {/* Presets */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="text-[12px] text-neutral-400 dark:text-neutral-500">示例：</span>
            {PRESETS.map((p) => (
              <button
                key={p.name}
                type="button"
                onClick={() => handlePreset(p)}
                className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white/60 px-3 py-1.5 text-[12px] text-neutral-600 transition hover:border-amber-400 hover:bg-amber-50 hover:text-amber-700 dark:border-white/10 dark:bg-white/5 dark:text-neutral-300 dark:hover:border-amber-400/50 dark:hover:bg-amber-500/10 dark:hover:text-amber-200"
              >
                <span>{p.emoji}</span>
                {p.name}
              </button>
            ))}
          </div>

          {/* Action */}
          <div className="mt-7 flex items-center justify-between gap-4">
            <p className="text-[12px] text-neutral-400 dark:text-neutral-500">
              {canAnalyze ? "已就绪，点击开始分析" : "请填写数据描述或分析目标"}
            </p>
            <button
              type="button"
              onClick={handleAnalyze}
              disabled={!canAnalyze || loading}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-6 py-3 text-[14px] font-semibold text-white shadow-lg shadow-amber-500/30 transition hover:shadow-amber-500/50 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
            >
              {loading ? (
                <>
                  <span className="flex gap-1">
                    <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-white" style={{ animationDelay: "0ms" }} />
                    <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-white" style={{ animationDelay: "150ms" }} />
                    <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-white" style={{ animationDelay: "300ms" }} />
                  </span>
                  分析中…
                </>
              ) : (
                <>
                  <SparkIcon />
                  开始分析
                </>
              )}
            </button>
          </div>
        </section>

        {/* Loading skeleton */}
        {loading && (
          <section className="mt-8 space-y-4">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-28 rounded-2xl border border-neutral-200/70 bg-white/50 dark:border-white/10 dark:bg-white/[0.02]"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(140,140,160,0.06) 25%, rgba(140,140,160,0.14) 37%, rgba(140,140,160,0.06) 63%)",
                  backgroundSize: "400% 100%",
                  animation: "shimmer 1.4s ease-in-out infinite",
                }}
              />
            ))}
          </section>
        )}

        {/* Results */}
        {result && !loading && (
          <section className="mt-8 animate-fade-up">
            {/* Section header + copy */}
            <div className="mb-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="font-mono-stack text-xs font-semibold text-neutral-400 dark:text-neutral-500">
                  02 · 分析结果
                </span>
                <span className="h-px w-16 bg-gradient-to-r from-neutral-200 to-transparent dark:from-white/10" />
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-[12px] font-medium transition ${
                  copied
                    ? "border-emerald-400 bg-emerald-50 text-emerald-600 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-300"
                    : "border-neutral-200 bg-white/60 text-neutral-600 hover:border-amber-400 hover:text-amber-600 dark:border-white/10 dark:bg-white/5 dark:text-neutral-300 dark:hover:text-amber-300"
                }`}
              >
                {copied ? <CheckIcon /> : <CopyIcon />}
                {copied ? "已复制" : "复制结果"}
              </button>
            </div>

            {/* Overview card */}
            <Card delay={0}>
              <CardTitle icon="概览" title="数据概览" />
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {result.overview.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl border border-neutral-200/70 bg-white/50 p-4 dark:border-white/10 dark:bg-white/[0.03]"
                  >
                    <div className="text-[11px] text-neutral-500 dark:text-neutral-400">
                      {m.label}
                    </div>
                    <div className="mt-1.5 flex items-baseline gap-1.5">
                      <span className="font-mono-stack text-xl font-semibold tracking-tight">
                        {m.value}
                      </span>
                      <TrendArrow trend={m.trend} />
                    </div>
                    <div className="mt-1 text-[11px] text-neutral-400 dark:text-neutral-500">
                      {m.note}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 grid gap-3 text-[13px] sm:grid-cols-3">
                <Meta label="记录总数" value={result.overview.recordCount} />
                <Meta label="时间范围" value={result.overview.timeRange} />
                <Meta label="数据完整度" value={result.overview.completeness} />
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {result.overview.dimensions.map((d) => (
                  <span
                    key={d}
                    className="rounded-md bg-neutral-100 px-2 py-1 text-[11px] text-neutral-600 dark:bg-white/5 dark:text-neutral-300"
                  >
                    # {d}
                  </span>
                ))}
              </div>
            </Card>

            {/* Insights */}
            <Card delay={80}>
              <CardTitle icon="洞察" title="关键洞察" count={result.insights.length} />
              <ul className="mt-4 space-y-3">
                {result.insights.map((ins) => (
                  <li
                    key={ins.id}
                    className="group rounded-2xl border border-neutral-200/70 bg-white/40 p-4 transition hover:border-amber-300/60 hover:bg-amber-50/40 dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-amber-400/40 dark:hover:bg-amber-500/[0.04]"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-amber-500/10 px-1.5 font-mono-stack text-[11px] font-semibold text-amber-600 dark:text-amber-300">
                        {ins.tag}
                      </span>
                      <div>
                        <div className="text-[14px] font-semibold leading-snug">
                          {ins.title}
                        </div>
                        <p className="mt-1 text-[13px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                          {ins.detail}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Recommendations */}
            <Card delay={160}>
              <CardTitle icon="建议" title="分析建议" count={result.recommendations.length} />
              <ul className="mt-4 space-y-3">
                {result.recommendations.map((rec) => (
                  <li
                    key={rec.id}
                    className="rounded-2xl border border-neutral-200/70 bg-white/40 p-4 transition hover:border-emerald-300/60 hover:bg-emerald-50/40 dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-emerald-400/40 dark:hover:bg-emerald-500/[0.04]"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 inline-flex h-6 min-w-[2.2rem] items-center justify-center rounded-md px-1.5 text-[11px] font-semibold ring-1 ${priorityStyle[rec.priority]}`}
                      >
                        {rec.priority}
                      </span>
                      <div>
                        <div className="text-[14px] font-semibold leading-snug">
                          {rec.title}
                        </div>
                        <p className="mt-1 text-[13px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                          {rec.detail}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Trend */}
            <Card delay={240}>
              <CardTitle icon="趋势" title="数据趋势" />
              <p className="mt-4 text-[14px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                {result.trend.summary}
              </p>
              <div className="mt-5 relative">
                <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-amber-400/60 via-neutral-300/40 to-emerald-400/60 dark:via-white/10" />
                <ol className="space-y-4">
                  {result.trend.phases.map((p, idx) => (
                    <li key={p.phase} className="relative pl-8">
                      <span className="absolute left-0 top-1 flex h-3.5 w-3.5 items-center justify-center">
                        <span className="h-3.5 w-3.5 rounded-full border-2 border-amber-400 bg-[#f6f5f1] dark:bg-[#0a0d14]" />
                      </span>
                      <div className="text-[13px] font-semibold text-neutral-800 dark:text-neutral-200">
                        {p.phase}
                      </div>
                      <p className="mt-0.5 text-[13px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                        {p.description}
                      </p>
                      {idx === result.trend.phases.length - 1 && (
                        <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-300">
                          ↑ 二次抬头信号
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            </Card>

            <p className="mt-6 text-center text-[11px] text-neutral-400 dark:text-neutral-600">
              本报告由 Analysis Agent 数据分析AI助手 生成 · 内容基于输入规则推演
            </p>
          </section>
        )}
      </main>
    </div>
  );
}

/* ----------------------- Small components ------------------------ */
function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <div className="mb-1.5 flex items-baseline justify-between">
        <span className="text-[13px] font-semibold text-neutral-800 dark:text-neutral-200">
          {label}
        </span>
        {hint && (
          <span className="text-[11px] text-neutral-400 dark:text-neutral-500">
            {hint}
          </span>
        )}
      </div>
      {children}
    </label>
  );
}

function Card({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <div
      className="mt-4 rounded-3xl border border-neutral-200/80 bg-white/70 p-6 shadow-lg shadow-neutral-300/15 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.03] dark:shadow-black/20 sm:p-7"
      style={{ animation: `fade-up 0.5s ease-out both ${delay}ms` }}
    >
      {children}
    </div>
  );
}

function CardTitle({
  icon,
  title,
  count,
}: {
  icon: string;
  title: string;
  count?: number;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="inline-flex items-center rounded-md bg-neutral-900/5 px-2 py-0.5 font-mono-stack text-[10px] font-semibold uppercase tracking-wider text-neutral-500 dark:bg-white/10 dark:text-neutral-400">
        {icon}
      </span>
      <h2 className="text-[15px] font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
        {title}
      </h2>
      {typeof count === "number" && (
        <span className="rounded-full bg-amber-500/10 px-2 py-0.5 text-[11px] font-medium text-amber-600 dark:text-amber-300">
          {count}
        </span>
      )}
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-neutral-200/70 bg-white/40 px-4 py-3 dark:border-white/10 dark:bg-white/[0.02]">
      <div className="text-[11px] text-neutral-500 dark:text-neutral-400">{label}</div>
      <div className="mt-0.5 font-mono-stack text-[15px] font-semibold">{value}</div>
    </div>
  );
}

function TrendArrow({ trend }: { trend: "up" | "down" | "flat" }) {
  if (trend === "flat") return null;
  return (
    <span
      className={`text-[10px] ${trend === "up" ? "text-emerald-500" : "text-rose-500"}`}
    >
      {trend === "up" ? "▲" : "▼"}
    </span>
  );
}
