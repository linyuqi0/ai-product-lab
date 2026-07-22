"use client";

import { useState } from "react";

/* ------------------------------------------------------------------ */
/*  类型定义                                                           */
/* ------------------------------------------------------------------ */
interface CompanyOverview {
  name: string;
  founded: string;
  headquarters: string;
  scale: string;
  funding: string;
  website: string;
  description: string;
}

interface PricingTier {
  name: string;
  price: string;
  desc: string;
}

interface ProductAnalysis {
  coreFeatures: string[];
  targetUsers: string[];
  pricingStrategy: string;
  pricingTiers: PricingTier[];
}

interface SWOT {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

interface ResearchResult {
  overview: CompanyOverview;
  product: ProductAnalysis;
  swot: SWOT;
}

/* ------------------------------------------------------------------ */
/*  Mock 数据生成                                                       */
/* ------------------------------------------------------------------ */
function buildMockResult(name: string): ResearchResult {
  const display = name.trim() || "Acme Cloud";
  return {
    overview: {
      name: display,
      founded: "2016 年",
      headquarters: "美国 · 旧金山",
      scale: "800+ 员工",
      funding: "D 轮 / 2.4 亿美元",
      website: "https://acme.example.com",
      description: `${display} 是一家专注于企业级协作与生产力工具的 SaaS 公司，通过云端一体化平台帮助企业打通文档、项目与数据流，客户覆盖全球 70+ 国家。`,
    },
    product: {
      coreFeatures: [
        "实时多人协作文档与知识库",
        "可视化项目管理与自动化工作流",
        "跨部门数据看板与 BI 分析",
        "开放 API 与 200+ 第三方集成",
        "AI 智能摘要与内容生成",
      ],
      targetUsers: ["中型科技企业", "产品与研发团队", "远程协作组织", "咨询与专业服务"],
      pricingStrategy: "采用「免费增值 + 按席位订阅」模式，以免费版降低获客门槛，通过团队协作场景驱动付费转化，企业版按功能与合规需求分层定价。",
      pricingTiers: [
        { name: "Free", price: "$0", desc: "适合个人与小团队，基础协作功能" },
        { name: "Pro", price: "$12/席位/月", desc: "高级权限、自动化与集成" },
        { name: "Enterprise", price: "定制报价", desc: "SSO、审计日志与专属支持" },
      ],
    },
    swot: {
      strengths: [
        "产品矩阵完整，一体化体验强",
        "AI 能力领先，自动化程度高",
        "生态集成丰富，切换成本低",
      ],
      weaknesses: [
        "企业版定价偏高，中小客户敏感",
        "移动端体验弱于桌面端",
        "高级功能学习曲线较陡",
      ],
      opportunities: [
        "AI 原生工作流需求快速增长",
        "新兴市场企业数字化转型加速",
        "行业垂直方案存在空白",
      ],
      threats: [
        "巨头（Microsoft、Google）生态挤压",
        "开源替代方案不断成熟",
        "数据合规与隐私监管趋严",
      ],
    },
  };
}

/* ------------------------------------------------------------------ */
/*  小组件                                                              */
/* ------------------------------------------------------------------ */
function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-200/70 bg-slate-50/60 p-4 transition-colors dark:border-slate-700/60 dark:bg-slate-800/40">
      <dt className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
        {label}
      </dt>
      <dd className="mt-1 text-base font-semibold text-slate-900 dark:text-slate-100">
        {value}
      </dd>
    </div>
  );
}

function SectionCard({
  title,
  icon,
  accent,
  children,
}: {
  title: string;
  icon: string;
  accent: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur transition-colors dark:border-slate-700/70 dark:bg-slate-900/60 sm:p-8">
      <header className="mb-6 flex items-center gap-3">
        <span
          className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg ${accent}`}
        >
          {icon}
        </span>
        <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          {title}
        </h2>
      </header>
      {children}
    </section>
  );
}

function SwotQuadrant({
  title,
  subtitle,
  items,
  ring,
  chip,
  dot,
}: {
  title: string;
  subtitle: string;
  items: string[];
  ring: string;
  chip: string;
  dot: string;
}) {
  return (
    <div className={`rounded-2xl border p-5 ${ring}`}>
      <div className="mb-3 flex items-center gap-2">
        <span className={`h-2.5 w-2.5 rounded-full ${dot}`} />
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">
          {title}
        </h3>
        <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${chip}`}>
          {subtitle}
        </span>
      </div>
      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex gap-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
          >
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  主页面                                                              */
/* ------------------------------------------------------------------ */
export default function Home() {
  const [name, setName] = useState("");
  const [isResearching, setIsResearching] = useState(false);
  const [result, setResult] = useState<ResearchResult | null>(null);

  const handleResearch = () => {
    setIsResearching(true);
    setResult(null);
    window.setTimeout(() => {
      setResult(buildMockResult(name));
      setIsResearching(false);
    }, 1400);
  };

  const examples = ["Notion", "Figma", "Linear", "Airtable"];

  return (
    <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      {/* 顶部标题 */}
      <header className="mb-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
          AI Powered · Competitive Intelligence
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          Research Agent{" "}
          <span className="bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent">
            竞品调研AI助手
          </span>
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
          输入竞品名称，AI 将自动搜集公开信息，生成公司概览、产品分析与 SWOT 战略洞察报告。
        </p>
      </header>

      {/* 输入区域 */}
      <div className="mb-10 rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-sm backdrop-blur transition-colors dark:border-slate-700/70 dark:bg-slate-900/60 sm:p-6">
        <label
          htmlFor="competitor"
          className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          竞品名称
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id="competitor"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !isResearching) handleResearch();
            }}
            placeholder="例如：Notion"
            className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
          <button
            type="button"
            onClick={handleResearch}
            disabled={isResearching}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:from-indigo-600 hover:to-violet-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isResearching ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                调研中
              </>
            ) : (
              <>🔍 开始调研</>
            )}
          </button>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-500 dark:text-slate-400">试试：</span>
          {examples.map((ex) => (
            <button
              key={ex}
              type="button"
              onClick={() => setName(ex)}
              className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-600 transition hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-indigo-500/50 dark:hover:text-indigo-300"
            >
              {ex}
            </button>
          ))}
        </div>
      </div>

      {/* 加载状态 */}
      {isResearching && (
        <div className="mb-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/50 py-16 text-center dark:border-slate-700 dark:bg-slate-900/40">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-indigo-400 [animation-delay:-0.3s]" />
            <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-violet-400 [animation-delay:-0.15s]" />
            <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-indigo-400" />
          </div>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            正在搜集公开信息并生成分析报告…
          </p>
        </div>
      )}

      {/* 调研结果 */}
      {result && !isResearching && (
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50">
              调研报告
              <span className="ml-2 text-slate-400">/</span>
              <span className="ml-2 text-slate-500 dark:text-slate-400">
                {result.overview.name}
              </span>
            </h2>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
              ✓ 报告已生成
            </span>
          </div>

          {/* 公司概览 */}
          <SectionCard title="公司概览" icon="🏢" accent="bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300">
            <p className="mb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {result.overview.description}
            </p>
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <StatTile label="成立时间" value={result.overview.founded} />
              <StatTile label="总部" value={result.overview.headquarters} />
              <StatTile label="团队规模" value={result.overview.scale} />
              <StatTile label="融资情况" value={result.overview.funding} />
            </dl>
          </SectionCard>

          {/* 产品分析 */}
          <SectionCard title="产品分析" icon="🎯" accent="bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-300">
            <div className="grid gap-6 lg:grid-cols-2">
              <div>
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  核心功能
                </h3>
                <ul className="space-y-2">
                  {result.product.coreFeatures.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200"
                    >
                      <span className="mt-0.5 text-violet-500">▹</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <h3 className="mb-3 mt-6 text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  目标用户
                </h3>
                <div className="flex flex-wrap gap-2">
                  {result.product.targetUsers.map((u) => (
                    <span
                      key={u}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      {u}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  定价策略
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {result.product.pricingStrategy}
                </p>
                <div className="space-y-2">
                  {result.product.pricingTiers.map((tier) => (
                    <div
                      key={tier.name}
                      className="flex items-center justify-between rounded-xl border border-slate-200/70 bg-slate-50/60 px-4 py-3 dark:border-slate-700/60 dark:bg-slate-800/40"
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {tier.name}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {tier.desc}
                        </p>
                      </div>
                      <span className="shrink-0 text-sm font-bold text-indigo-600 dark:text-indigo-400">
                        {tier.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SectionCard>

          {/* SWOT 分析 */}
          <SectionCard title="SWOT 战略分析" icon="📊" accent="bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-300">
            <div className="grid gap-4 sm:grid-cols-2">
              <SwotQuadrant
                title="优势 Strengths"
                subtitle="S"
                items={result.swot.strengths}
                ring="border-emerald-200/70 bg-emerald-50/40 dark:border-emerald-500/20 dark:bg-emerald-500/5"
                chip="bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"
                dot="bg-emerald-500"
              />
              <SwotQuadrant
                title="劣势 Weaknesses"
                subtitle="W"
                items={result.swot.weaknesses}
                ring="border-rose-200/70 bg-rose-50/40 dark:border-rose-500/20 dark:bg-rose-500/5"
                chip="bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300"
                dot="bg-rose-500"
              />
              <SwotQuadrant
                title="机会 Opportunities"
                subtitle="O"
                items={result.swot.opportunities}
                ring="border-sky-200/70 bg-sky-50/40 dark:border-sky-500/20 dark:bg-sky-500/5"
                chip="bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300"
                dot="bg-sky-500"
              />
              <SwotQuadrant
                title="威胁 Threats"
                subtitle="T"
                items={result.swot.threats}
                ring="border-amber-200/70 bg-amber-50/40 dark:border-amber-500/20 dark:bg-amber-500/5"
                chip="bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300"
                dot="bg-amber-500"
              />
            </div>
          </SectionCard>
        </div>
      )}

      {/* 空状态提示 */}
      {!result && !isResearching && (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/40 py-16 text-center dark:border-slate-700 dark:bg-slate-900/30">
          <div className="text-4xl">🔬</div>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
            输入竞品名称并点击「开始调研」，生成完整分析报告
          </p>
        </div>
      )}

      <footer className="mt-14 border-t border-slate-200 pt-6 text-center text-xs text-slate-400 dark:border-slate-800 dark:text-slate-500">
        Research Agent · 竞品调研AI助手 · 数据为 Mock 演示
      </footer>
    </main>
  );
}
