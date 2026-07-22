"use client";

import { useState, useMemo } from "react";

type Category = "产品" | "开发" | "营销" | "写作";

interface Prompt {
  id: number;
  title: string;
  category: Category;
  content: string;
}

const CATEGORIES: ("全部" | Category)[] = [
  "全部",
  "产品",
  "开发",
  "营销",
  "写作",
];

const PROMPTS: Prompt[] = [
  {
    id: 1,
    title: "产品需求文档生成器",
    category: "产品",
    content:
      "你是一位资深产品经理。请根据以下用户故事，输出一份结构化的产品需求文档（PRD），包含：1. 背景与目标；2. 用户画像；3. 核心功能列表；4. 非功能性需求；5. 验收标准；6. 风险与依赖。用户故事：{在此填写}",
  },
  {
    id: 2,
    title: "代码审查助手",
    category: "开发",
    content:
      "你是一位严谨的代码审查专家。请对以下代码进行审查，关注：1. 潜在 Bug；2. 性能问题；3. 可读性与命名规范；4. 安全隐患；5. 可维护性。请按严重程度分级输出建议，并给出修复后的示例代码。代码：{在此粘贴}",
  },
  {
    id: 3,
    title: "营销文案撰写",
    category: "营销",
    content:
      "你是一位创意营销文案专家。请为以下产品撰写 3 条不同风格的推广文案（理性诉求、感性诉求、社交传播），每条不超过 80 字，包含核心卖点、行动号召，并适配微信朋友圈场景。产品信息：{在此填写}",
  },
  {
    id: 4,
    title: "文章大纲生成",
    category: "写作",
    content:
      "你是一位内容策划编辑。请根据以下主题，生成一份结构清晰的文章大纲，要求：1. 包含引言、3-5 个主体章节、结语；2. 每个章节附带 2-3 个论点要点；3. 标注建议字数分配；4. 推荐一个吸引人的标题。主题：{在此填写}",
  },
  {
    id: 5,
    title: "用户故事拆解",
    category: "产品",
    content:
      "你是一位敏捷产品经理。请将以下粗粒度的需求，拆解为符合 INVEST 原则的用户故事集合，每个故事包含：作为…我希望…以便…，并标注优先级（MoSCoW）与预估故事点。需求：{在此填写}",
  },
  {
    id: 6,
    title: "SQL 查询优化器",
    category: "开发",
    content:
      "你是一位数据库性能优化专家。请分析以下 SQL 查询，给出：1. 执行计划层面的潜在问题；2. 索引优化建议；3. 重写后的等价 SQL；4. 预期性能提升说明。表结构与查询：{在此粘贴}",
  },
  {
    id: 7,
    title: "社交媒体文案",
    category: "营销",
    content:
      "你是一位社交媒体运营专家。请为以下活动撰写一套多平台文案：微博（140 字内）、小红书（含表情与话题标签）、抖音短视频脚本（含分镜与口播）。活动信息：{在此填写}",
  },
  {
    id: 8,
    title: "简历优化建议",
    category: "写作",
    content:
      "你是一位资深招聘顾问。请审查以下简历，从：1. STAR 法则完整度；2. 量化成果表达；3. 关键词匹配度；4. 排版与语言专业度 四个维度给出评分与具体修改建议。简历：{在此粘贴}",
  },
];

const CATEGORY_STYLES: Record<Category, string> = {
  产品: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  开发: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
  营销: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  写作: "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300",
};

export default function Home() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<"全部" | Category>(
    "全部"
  );
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const filteredPrompts = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    return PROMPTS.filter((p) => {
      const matchCategory =
        activeCategory === "全部" || p.category === activeCategory;
      const matchKeyword =
        !keyword ||
        p.title.toLowerCase().includes(keyword) ||
        p.content.toLowerCase().includes(keyword);
      return matchCategory && matchKeyword;
    });
  }, [search, activeCategory]);

  const handleCopy = async (prompt: Prompt) => {
    try {
      await navigator.clipboard.writeText(prompt.content);
      setCopiedId(prompt.id);
      setTimeout(() => setCopiedId((prev) => (prev === prompt.id ? null : prev)), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 dark:bg-neutral-950 dark:text-gray-100">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {/* 顶部标题 */}
        <header className="mb-8 text-center">
          <h1 className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-3xl font-bold tracking-tight text-transparent dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400 sm:text-4xl">
            Prompt Box - AI提示词管理平台
          </h1>
          <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
            精选高质量提示词，让 AI 更懂你的需求
          </p>
        </header>

        {/* 搜索框 */}
        <div className="mb-5">
          <div className="relative">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="搜索提示词标题或内容…"
              className="w-full rounded-xl border border-gray-200 bg-white px-5 py-3 pl-11 text-sm shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 dark:border-neutral-700 dark:bg-neutral-900 dark:focus:border-indigo-500 dark:focus:ring-indigo-900/40"
            />
            <svg
              className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"
              />
            </svg>
          </div>
        </div>

        {/* 分类标签筛选 */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  active
                    ? "bg-indigo-600 text-white shadow-sm dark:bg-indigo-500"
                    : "bg-white text-gray-600 ring-1 ring-gray-200 hover:bg-gray-100 dark:bg-neutral-900 dark:text-gray-300 dark:ring-neutral-700 dark:hover:bg-neutral-800"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Prompt 卡片列表 */}
        {filteredPrompts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 py-16 text-center text-sm text-gray-400 dark:border-neutral-700">
            未找到匹配的提示词
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPrompts.map((prompt) => {
              const copied = copiedId === prompt.id;
              return (
                <article
                  key={prompt.id}
                  className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900"
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <h2 className="line-clamp-1 text-base font-semibold">
                      {prompt.title}
                    </h2>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${CATEGORY_STYLES[prompt.category]}`}
                    >
                      {prompt.category}
                    </span>
                  </div>
                  <p className="mb-4 line-clamp-4 flex-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    {prompt.content}
                  </p>
                  <button
                    onClick={() => handleCopy(prompt)}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
                      copied
                        ? "bg-emerald-500 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-neutral-800 dark:text-gray-200 dark:hover:bg-neutral-700"
                    }`}
                  >
                    {copied ? (
                      <>
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        已复制
                      </>
                    ) : (
                      <>
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-2M8 5a2 2 0 002 2h6a2 2 0 002-2M8 5a2 2 0 012-2h6a2 2 0 012 2m0 0V3a2 2 0 00-2-2h-6a2 2 0 00-2 2v4"
                          />
                        </svg>
                        复制
                      </>
                    )}
                  </button>
                </article>
              );
            })}
          </div>
        )}

        {/* 页脚 */}
        <footer className="mt-12 text-center text-xs text-gray-400 dark:text-gray-600">
          Prompt Box · 共 {PROMPTS.length} 个提示词
        </footer>
      </div>
    </main>
  );
}
