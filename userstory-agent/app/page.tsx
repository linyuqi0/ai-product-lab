"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type FormState = {
  productName: string;
  productDescription: string;
  targetUsers: string;
  coreFeatures: string;
};

type Priority = "高" | "中" | "低";

type UserStory = {
  id: string;
  role: string;
  want: string;
  benefit: string;
  priority: Priority;
  feature: string;
};

const SAMPLE: FormState = {
  productName: "潮汐 · 专注力协作工具",
  productDescription:
    "一款面向远程团队的深度协作工具，将任务管理、文档协同与专注力计时融合为一体，帮助分布式团队在异步工作模式下保持对齐与心流。",
  targetUsers:
    "远程团队的产品经理\n需要深度专注的设计师\n采用异步协作的初创团队成员",
  coreFeatures:
    "专注舱：基于番茄节奏的多人协作计时\n任务流：以看板与时间线双视图组织工作\n协同文档：实时协作编辑与评论锚点\n专注报告：个人与团队的周度心流分析\n智能提醒：基于日程与任务的低打扰通知",
};

const SECTION_LABELS = {
  productName: "产品名称",
  productDescription: "产品描述",
  targetUsers: "目标用户角色（每行一个）",
  coreFeatures: "主要功能（每行一项，可用「名称：描述」格式）",
} as const;

const PRIORITY_ORDER: Priority[] = ["高", "中", "低"];

const PRIORITY_STYLE: Record<
  Priority,
  { color: string; bg: string; border: string; dot: string }
> = {
  高: {
    color: "var(--high)",
    bg: "var(--high-soft)",
    border: "var(--high)",
    dot: "var(--high)",
  },
  中: {
    color: "var(--med)",
    bg: "var(--med-soft)",
    border: "var(--med)",
    dot: "var(--med)",
  },
  低: {
    color: "var(--low)",
    bg: "var(--low-soft)",
    border: "var(--low)",
    dot: "var(--low)",
  },
};

function parseLines(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
}

function splitFeatureLine(line: string): { name: string; desc: string } {
  const m = line.match(/^([^:：\-—–]+?)\s*[:：\-—–]\s*(.+)$/);
  if (m) {
    return { name: m[1].trim(), desc: m[2].trim() };
  }
  return { name: line, desc: "" };
}

function pad(n: number) {
  return n < 10 ? `0${n}` : `${n}`;
}

function fmtDate(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

// 从目标用户行中提炼一个简洁的角色名（去掉数量、场景等修饰）
function refineRole(line: string): string {
  // 去掉前置数量描述，如 "5-30 人的远程产品/设计团队"
  let r = line.replace(/^[0-9\-~至到]+\s*人\S*/, "").trim();
  if (!r) r = line;
  // 截断过长描述
  if (r.length > 18) r = r.slice(0, 18) + "…";
  return r || "目标用户";
}

function buildStories(form: FormState): UserStory[] {
  const roles = parseLines(form.targetUsers).map(refineRole);
  const features = parseLines(form.coreFeatures).map(splitFeatureLine);

  if (features.length === 0) return [];

  const fallbackRole = roles[0] || "目标用户";

  return features.map((f, i) => {
    const role = roles.length ? roles[i % roles.length] : fallbackRole;
    const benefit =
      f.desc ||
      `在使用 ${form.productName.trim() || "本产品"} 时获得更顺畅的体验`;
    const priority = PRIORITY_ORDER[i % 3];
    return {
      id: `US-${pad(i + 1)}`,
      role,
      want: f.name,
      benefit,
      priority,
      feature: f.name,
    };
  });
}

function toMarkdown(productName: string, stories: UserStory[]): string {
  const lines: string[] = [];
  lines.push(`# 用户故事列表 - ${productName.trim() || "未命名产品"}`);
  lines.push("");
  lines.push(`> 生成于 ${fmtDate(new Date())} · 共 ${stories.length} 条用户故事`);
  lines.push("");

  PRIORITY_ORDER.forEach((p) => {
    const group = stories.filter((s) => s.priority === p);
    if (group.length === 0) return;
    lines.push(`## ${p}优先级`);
    lines.push("");
    group.forEach((s, i) => {
      lines.push(
        `${i + 1}. [${s.id}] 作为${s.role}，我希望${s.want}，以便${s.benefit}。`
      );
    });
    lines.push("");
  });

  lines.push("---");
  lines.push("");
  lines.push("_本文档由 User Story Agent 自动生成，仅作参考。_");
  return lines.join("\n");
}

const inputBase =
  "w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elev)] px-3.5 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--muted)]/60 outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20";

export default function Home() {
  const [form, setForm] = useState<FormState>(SAMPLE);
  const [stories, setStories] = useState<UserStory[]>([]);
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
      const built = buildStories(form);
      setStories(built);
      setMarkdown(toMarkdown(form.productName, built));
      setGenerating(false);
    }, 350);
  };

  // 首次加载用示例数据生成一份预览
  useEffect(() => {
    const built = buildStories(SAMPLE);
    setStories(built);
    setMarkdown(toMarkdown(SAMPLE.productName, built));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCopy = async () => {
    if (!markdown) return;
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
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

  const handleField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const featureCount = useMemo(
    () => parseLines(form.coreFeatures).length,
    [form.coreFeatures]
  );

  const priorityCounts = useMemo(() => {
    const counts: Record<Priority, number> = { 高: 0, 中: 0, 低: 0 };
    stories.forEach((s) => (counts[s.priority] += 1));
    return counts;
  }, [stories]);

  return (
    <div className="relative z-10 min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)] font-serif text-lg font-semibold text-white shadow-sm">
              US
            </div>
            <div className="leading-tight">
              <h1 className="font-serif text-lg font-semibold tracking-tight text-[var(--fg)] sm:text-xl">
                User Story Agent
              </h1>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
                用户故事AI生成器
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
                    placeholder={"每行一个目标用户角色\n例如：远程团队的产品经理"}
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
                        <path d="M12 3v3M12 18v3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M3 12h3M18 12h3M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
                        <circle cx="12" cy="12" r="3.5" />
                      </svg>
                      生成用户故事
                    </>
                  )}
                </button>
              </div>

              <p className="mt-3 px-1 text-xs leading-relaxed text-[var(--muted)]">
                提示：在浏览器本地组装用户故事，不会上传任何数据。
              </p>
            </div>
          </section>

          {/* Result */}
          <section className="lg:col-span-7 xl:col-span-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-[var(--fg)]">
                  用户故事列表
                </h2>
                <p className="mt-0.5 text-xs text-[var(--muted)]">
                  {stories.length > 0
                    ? `共 ${stories.length} 条 · 高 ${priorityCounts["高"]} / 中 ${priorityCounts["中"]} / 低 ${priorityCounts["低"]}`
                    : "支持复制为 Markdown"}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  disabled={stories.length === 0}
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
              </div>
            </div>

            <div
              ref={resultRef}
              className="min-h-[60vh] rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)] p-6 shadow-sm sm:p-8"
            >
              {stories.length > 0 ? (
                <div className="space-y-4">
                  {stories.map((s) => (
                    <StoryCard key={s.id} story={s} />
                  ))}
                </div>
              ) : (
                <div className="flex h-full min-h-[50vh] flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-dashed border-[var(--border)] text-[var(--muted)]">
                    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 5h16M4 5v14a2 2 0 002 2h12a2 2 0 002-2V5M9 10h6M9 14h4" />
                    </svg>
                  </div>
                  <p className="font-serif text-lg text-[var(--fg)]">暂无用户故事</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    填写左侧表单并点击「生成用户故事」
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>
      </main>

      <footer className="mx-auto max-w-7xl px-5 pb-10 pt-4 sm:px-8">
        <p className="text-center text-xs text-[var(--muted)]">
          User Story Agent · 基于表单输入在本地组装「作为…我希望…以便…」用户故事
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

function PriorityBadge({ priority }: { priority: Priority }) {
  const style = PRIORITY_STYLE[priority];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
      style={{ color: style.color, background: style.bg }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ background: style.dot }}
      />
      {priority}优先级
    </span>
  );
}

function StoryCard({ story }: { story: UserStory }) {
  const style = PRIORITY_STYLE[story.priority];
  return (
    <article
      className="group relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)]/30 p-4 transition hover:border-[var(--accent)]/50 sm:p-5"
      style={{ borderLeft: `4px solid ${style.border}` }}
    >
      <div className="mb-3 flex flex-wrap items-center gap-2.5">
        <span className="rounded-md bg-[var(--accent)]/12 px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent)]">
          {story.id}
        </span>
        <PriorityBadge priority={story.priority} />
        <span className="text-[11px] text-[var(--muted)]">
          来源功能 · {story.feature}
        </span>
      </div>

      <p className="text-sm leading-7 text-[var(--fg)] sm:text-[15px] sm:leading-8">
        <span className="font-semibold text-[var(--accent)]">作为</span>
        <span className="text-[var(--fg)]">{story.role}</span>
        <span className="mx-1 text-[var(--muted)]">，</span>
        <span className="font-semibold text-[var(--accent)]">我希望</span>
        <span className="text-[var(--fg)]">{story.want}</span>
        <span className="mx-1 text-[var(--muted)]">，</span>
        <span className="font-semibold text-[var(--accent)]">以便</span>
        <span className="text-[var(--fg)]">{story.benefit}</span>
        <span className="text-[var(--muted)]">。</span>
      </p>
    </article>
  );
}
