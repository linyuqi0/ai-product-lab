type Project = {
  name: string;
  icon: string;
  description: string;
  slug: string;
};

const projects: Project[] = [
  {
    name: "Prompt Box",
    icon: "📦",
    description: "AI提示词管理平台",
    slug: "prompt-box",
  },
  {
    name: "PRD Generator",
    icon: "📝",
    description: "PRD文档AI生成器",
    slug: "prd-generator",
  },
  {
    name: "AI Toolkit",
    icon: "🔧",
    description: "在线工具集",
    slug: "ai-toolkit",
  },
  {
    name: "Research Agent",
    icon: "🔍",
    description: "竞品调研Agent",
    slug: "research-agent",
  },
  {
    name: "User Story Agent",
    icon: "👥",
    description: "用户故事Agent",
    slug: "userstory-agent",
  },
  {
    name: "Roadmap Agent",
    icon: "🗺️",
    description: "路线图Agent",
    slug: "roadmap-agent",
  },
  {
    name: "SQL Agent",
    icon: "📊",
    description: "SQL生成Agent",
    slug: "sql-agent",
  },
  {
    name: "Analysis Agent",
    icon: "📈",
    description: "数据分析Agent",
    slug: "analysis-agent",
  },
];

const GITHUB_URL = "https://github.com/linyuqi0/ai-product-lab";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900 dark:bg-neutral-950 dark:text-gray-100">
      {/* 顶部导航栏 */}
      <header className="sticky top-0 z-20 border-b border-gray-200 bg-white/80 backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/80">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="text-xl" aria-hidden="true">
              🧭
            </span>
            <h1 className="text-lg font-semibold tracking-tight sm:text-xl">
              AI Product Ecosystem
            </h1>
          </div>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 dark:border-neutral-700 dark:text-gray-300 dark:hover:bg-neutral-800"
          >
            <svg
              viewBox="0 0 16 16"
              width="16"
              height="16"
              aria-hidden="true"
              fill="currentColor"
            >
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
            </svg>
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </div>
      </header>

      {/* 主区域 */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            AI 产品生态
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-600 dark:text-gray-400 sm:text-base">
            一站式导航到所有 AI 产品工具与 Agent，覆盖提示词管理、文档生成、调研、数据分析等场景。
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {projects.map((project) => (
            <a
              key={project.slug}
              href={`https://linyuqi0.github.io/ai-product-lab/${project.slug}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col rounded-xl border border-gray-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700"
            >
              <div className="flex items-center gap-3">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-lg bg-gray-100 text-2xl dark:bg-neutral-800"
                  aria-hidden="true"
                >
                  {project.icon}
                </span>
                <h3 className="text-base font-semibold tracking-tight">
                  {project.name}
                </h3>
              </div>
              <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
                {project.description}
              </p>
              <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-gray-500 transition-colors group-hover:text-gray-900 dark:text-gray-400 dark:group-hover:text-gray-100">
                访问项目
                <svg
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </main>

      {/* 底部版权 */}
      <footer className="border-t border-gray-200 dark:border-neutral-800">
        <div className="mx-auto w-full max-w-6xl px-6 py-6 text-center text-sm text-gray-500 dark:text-gray-400">
          © {new Date().getFullYear()} AI Product Ecosystem. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
