const tools = [
  {
    icon: "✨",
    name: "Prompt 优化工具",
    description: "优化和改进AI提示词",
  },
  {
    icon: "🗄️",
    name: "SQL 格式化工具",
    description: "格式化SQL查询语句",
  },
  {
    icon: "📊",
    name: "Mermaid 图表工具",
    description: "在线Mermaid图表预览",
  },
  {
    icon: "📝",
    name: "Markdown 转换工具",
    description: "Markdown转HTML",
  },
  {
    icon: "🔧",
    name: "JSON 格式化工具",
    description: "格式化和验证JSON",
  },
  {
    icon: "🔍",
    name: "正则表达式工具",
    description: "在线正则测试",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen px-6 py-12 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <header className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/50 px-4 py-1.5 text-sm font-medium text-indigo-700 backdrop-blur dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-300">
            <span className="h-2 w-2 rounded-full bg-indigo-500" />
            在线工具集
          </div>
          <h1 className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400">
            AI Toolkit
          </h1>
          <p className="mt-3 text-base text-gray-600 dark:text-gray-300">
            AI Toolkit - 在线工具集
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <div
              key={tool.name}
              className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white/70 p-6 shadow-sm backdrop-blur transition-all hover:-translate-y-1 hover:shadow-xl dark:border-gray-700 dark:bg-gray-800/60"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-3xl shadow-lg shadow-indigo-500/30">
                {tool.icon}
              </div>
              <h2 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">
                {tool.name}
              </h2>
              <p className="mb-5 text-sm text-gray-600 dark:text-gray-400">
                {tool.description}
              </p>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
              >
                使用工具
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </button>
            </div>
          ))}
        </div>

        <footer className="mt-16 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>AI Toolkit · 精选在线开发工具</p>
        </footer>
      </div>
    </main>
  );
}
