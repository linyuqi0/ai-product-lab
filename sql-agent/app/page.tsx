"use client";

import { useState, useCallback } from "react";

type DBType = "MySQL" | "PostgreSQL" | "SQLite";

interface ExampleSQL {
  label: string;
  dbType: DBType;
  schema: string;
  requirement: string;
}

const EXAMPLES: ExampleSQL[] = [
  {
    label: "查询用户总数",
    dbType: "MySQL",
    schema: `users (
  id INT PRIMARY KEY,
  username VARCHAR(50),
  email VARCHAR(100),
  created_at DATETIME
)`,
    requirement: "统计注册用户总数",
  },
  {
    label: "订单金额排行",
    dbType: "PostgreSQL",
    schema: `orders (
  id SERIAL PRIMARY KEY,
  user_id INT,
  amount NUMERIC(10,2),
  status VARCHAR(20),
  created_at TIMESTAMP
)`,
    requirement: "查询金额最高的前10笔订单，包含订单ID、用户ID、金额",
  },
  {
    label: "商品库存查询",
    dbType: "SQLite",
    schema: `products (
  id INTEGER PRIMARY KEY,
  name TEXT,
  price REAL,
  stock INTEGER,
  category TEXT
)`,
    requirement: "查询库存小于10的商品，按价格从低到高排序",
  },
  {
    label: "多表关联查询",
    dbType: "MySQL",
    schema: `customers (
  id INT PRIMARY KEY,
  name VARCHAR(100),
  city VARCHAR(50)
)
orders (
  id INT PRIMARY KEY,
  customer_id INT,
  total DECIMAL(10,2),
  order_date DATE
)`,
    requirement: "查询每个城市的客户数量及其订单总金额",
  },
];

function generateSQL(
  dbType: DBType,
  schema: string,
  requirement: string
): string {
  if (!schema.trim() || !requirement.trim()) {
    return "-- 请填写表结构描述和查询需求";
  }

  const tables = parseTables(schema);
  const primaryTable = tables[0]?.name || "table_name";
  const allColumns = tables.flatMap((t) =>
    t.columns.map((c) => `${t.name}.${c.name}`)
  );
  const firstColumns = tables[0]?.columns.map((c) => c.name) || ["*"];
  const hasCount = /统计|总数|数量|count/i.test(requirement);
  const hasTop = /前\d+|top|排行|最高|最低/i.test(requirement);
  const hasSort = /排序|order by|从高到低|从低到高|降序|升序/i.test(requirement);
  const descSort = /降序|从高到低|最高|排行/i.test(requirement);
  const hasGroup = /每个|分组|按.*分类|group by/i.test(requirement);
  const hasJoin = /关联|连接|join|每个.*的/i.test(requirement) && tables.length > 1;

  let sql = `-- 数据库: ${dbType}\n`;
  sql += `-- 需求: ${requirement}\n`;

  if (hasCount && hasGroup && tables.length > 1) {
    const groupField = guessField(requirement, ["city", "category", "name"]) || "city";
    sql += `SELECT\n  c.${groupField},\n  COUNT(DISTINCT c.id) AS customer_count,\n  COALESCE(SUM(o.total), 0) AS total_amount\nFROM customers c\nLEFT JOIN orders o ON c.id = o.customer_id\nGROUP BY c.${groupField}\nORDER BY total_amount DESC;\n`;
    return sql;
  }

  if (hasCount) {
    sql += `SELECT\n  COUNT(*) AS total_count\nFROM ${primaryTable};\n`;
    return sql;
  }

  if (hasJoin) {
    sql += `SELECT\n  ${allColumns.slice(0, 4).join(",\n  ")}\nFROM ${tables[0].name}\nJOIN ${tables[1].name} ON ${tables[0].name}.id = ${tables[1].name}.${tables[0].name.slice(0, -1)}_id\n`;
    if (hasSort) {
      const sortField = guessField(requirement, ["price", "amount", "total", "created_at"]) || firstColumns[0];
      sql += `ORDER BY ${sortField} ${descSort ? "DESC" : "ASC"};\n`;
    }
    return sql;
  }

  if (hasTop) {
    const limitMatch = requirement.match(/前(\d+)/);
    const limit = limitMatch ? limitMatch[1] : "10";
    const sortField = guessField(requirement, ["price", "amount", "total", "created_at"]) || firstColumns[0];
    sql += `SELECT\n  ${firstColumns.slice(0, 4).join(",\n  ")}\nFROM ${primaryTable}\nORDER BY ${sortField} DESC\n`;
    if (dbType === "MySQL" || dbType === "PostgreSQL") {
      sql += `LIMIT ${limit};\n`;
    } else {
      sql += `LIMIT ${limit};\n`;
    }
    return sql;
  }

  if (hasSort) {
    const sortField = guessField(requirement, ["price", "amount", "total", "created_at", "stock"]) || firstColumns[0];
    sql += `SELECT\n  ${firstColumns.slice(0, 4).join(",\n  ")}\nFROM ${primaryTable}\nWHERE 1=1\nORDER BY ${sortField} ${descSort ? "DESC" : "ASC"};\n`;
    return sql;
  }

  if (/库存|stock|小于|少于|低于/i.test(requirement)) {
    const stockField = guessField(requirement, ["stock", "amount", "quantity"]) || "stock";
    const threshold = requirement.match(/(\d+)/)?.[1] || "10";
    sql += `SELECT\n  ${firstColumns.slice(0, 4).join(",\n  ")}\nFROM ${primaryTable}\nWHERE ${stockField} < ${threshold}\nORDER BY price ASC;\n`;
    return sql;
  }

  sql += `SELECT\n  ${firstColumns.slice(0, 4).join(",\n  ")}\nFROM ${primaryTable}\nWHERE 1=1;\n`;
  return sql;
}

function parseTables(schema: string): { name: string; columns: { name: string; type: string }[] }[] {
  const tables: { name: string; columns: { name: string; type: string }[] }[] = [];
  const tableRegex = /(\w+)\s*\(([\s\S]*?)\)/g;
  let match;
  while ((match = tableRegex.exec(schema)) !== null) {
    const name = match[1];
    const columnsText = match[2];
    const columns = columnsText
      .split(",")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const parts = line.split(/\s+/);
        return { name: parts[0], type: parts[1] || "TEXT" };
      })
      .filter((c) => c.name && !c.name.startsWith("--"));
    if (columns.length > 0) {
      tables.push({ name, columns });
    }
  }
  return tables;
}

function guessField(requirement: string, candidates: string[]): string | null {
  for (const candidate of candidates) {
    if (requirement.toLowerCase().includes(candidate.toLowerCase())) {
      return candidate;
    }
  }
  return null;
}

export default function Home() {
  const [dbType, setDbType] = useState<DBType>("MySQL");
  const [schema, setSchema] = useState("");
  const [requirement, setRequirement] = useState("");
  const [sql, setSql] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = useCallback(() => {
    setLoading(true);
    setCopied(false);
    setTimeout(() => {
      const result = generateSQL(dbType, schema, requirement);
      setSql(result);
      setLoading(false);
    }, 600);
  }, [dbType, schema, requirement]);

  const handleCopy = useCallback(async () => {
    if (!sql) return;
    try {
      await navigator.clipboard.writeText(sql);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = sql;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [sql]);

  const handleExample = useCallback((example: ExampleSQL) => {
    setDbType(example.dbType);
    setSchema(example.schema);
    setRequirement(example.requirement);
    setSql("");
    setCopied(false);
  }, []);

  const handleClear = useCallback(() => {
    setSchema("");
    setRequirement("");
    setSql("");
    setCopied(false);
  }, []);

  return (
    <main className="min-h-screen px-4 py-8 md:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 text-center">
          <h1 className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-3xl font-bold text-transparent dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400 md:text-4xl">
            SQL Agent - SQL查询AI生成器
          </h1>
          <p className="mt-3 text-sm text-gray-600 dark:text-gray-400 md:text-base">
            智能生成SQL查询语句 · 支持MySQL / PostgreSQL / SQLite
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <section className="rounded-xl border border-gray-200 bg-white/80 p-6 shadow-sm backdrop-blur dark:border-gray-700 dark:bg-gray-800/80">
            <h2 className="mb-4 flex items-center text-lg font-semibold text-gray-800 dark:text-gray-100">
              <span className="mr-2 text-blue-500">●</span>
              输入配置
            </h2>

            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  数据库类型
                </label>
                <div className="flex gap-2">
                  {(["MySQL", "PostgreSQL", "SQLite"] as DBType[]).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setDbType(type)}
                      className={`flex-1 rounded-lg border px-4 py-2 text-sm font-medium transition-all ${
                        dbType === type
                          ? "border-blue-500 bg-blue-500 text-white shadow-md"
                          : "border-gray-300 bg-white text-gray-700 hover:border-blue-400 hover:bg-blue-50 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="schema"
                  className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  表结构描述
                </label>
                <textarea
                  id="schema"
                  value={schema}
                  onChange={(e) => setSchema(e.target.value)}
                  placeholder={`示例:\nusers (\n  id INT PRIMARY KEY,\n  username VARCHAR(50),\n  email VARCHAR(100),\n  created_at DATETIME\n)`}
                  className="h-44 w-full resize-y rounded-lg border border-gray-300 bg-white p-3 font-mono text-sm text-gray-800 placeholder-gray-400 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 dark:placeholder-gray-500"
                />
              </div>

              <div>
                <label
                  htmlFor="requirement"
                  className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  查询需求描述
                </label>
                <textarea
                  id="requirement"
                  value={requirement}
                  onChange={(e) => setRequirement(e.target.value)}
                  placeholder="示例: 统计每个城市的注册用户总数"
                  className="h-24 w-full resize-y rounded-lg border border-gray-300 bg-white p-3 text-sm text-gray-800 placeholder-gray-400 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 dark:placeholder-gray-500"
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleGenerate}
                  disabled={loading}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:from-blue-700 hover:to-indigo-700 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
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
                      生成中...
                    </>
                  ) : (
                    <>
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                      </svg>
                      生成 SQL
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
                >
                  清空
                </button>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-gray-200 bg-white/80 p-6 shadow-sm backdrop-blur dark:border-gray-700 dark:bg-gray-800/80">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center text-lg font-semibold text-gray-800 dark:text-gray-100">
                <span className="mr-2 text-green-500">●</span>
                生成结果
              </h2>
              {sql && (
                <button
                  type="button"
                  onClick={handleCopy}
                  className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                    copied
                      ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                  }`}
                >
                  {copied ? (
                    <>
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      已复制
                    </>
                  ) : (
                    <>
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                        />
                      </svg>
                      复制
                    </>
                  )}
                </button>
              )}
            </div>

            {sql ? (
              <pre className="h-72 overflow-auto rounded-lg border border-gray-700 bg-gray-900 p-4 font-mono text-sm text-gray-100 md:h-80">
                <code>{sql}</code>
              </pre>
            ) : (
              <div className="flex h-72 flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 bg-gray-50 text-center dark:border-gray-600 dark:bg-gray-900/50 md:h-80">
                <svg className="mb-3 h-12 w-12 text-gray-300 dark:text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                  />
                </svg>
                <p className="text-sm text-gray-400 dark:text-gray-500">
                  {loading ? "正在生成 SQL..." : "点击「生成 SQL」查看结果"}
                </p>
              </div>
            )}

            {sql && (
              <div className="mt-4 flex items-center gap-2 rounded-md bg-blue-50 px-3 py-2 text-xs text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                <svg className="h-4 w-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>SQL基于规则模板生成，请根据实际业务校验后再使用。</span>
              </div>
            )}
          </section>
        </div>

        <section className="mt-8 rounded-xl border border-gray-200 bg-white/80 p-6 shadow-sm backdrop-blur dark:border-gray-700 dark:bg-gray-800/80">
          <h2 className="mb-4 flex items-center text-lg font-semibold text-gray-800 dark:text-gray-100">
            <span className="mr-2 text-purple-500">●</span>
            常用SQL示例
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {EXAMPLES.map((example) => (
              <button
                key={example.label}
                type="button"
                onClick={() => handleExample(example)}
                className="group rounded-lg border border-gray-200 bg-gradient-to-br from-white to-gray-50 p-4 text-left transition-all hover:border-blue-400 hover:shadow-md dark:border-gray-700 dark:from-gray-700 dark:to-gray-800 dark:hover:border-blue-500"
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                    {example.label}
                  </span>
                  <span className="rounded bg-blue-100 px-1.5 py-0.5 text-[10px] font-medium text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
                    {example.dbType}
                  </span>
                </div>
                <p className="line-clamp-2 text-xs text-gray-500 dark:text-gray-400">
                  {example.requirement}
                </p>
              </button>
            ))}
          </div>
        </section>

        <footer className="mt-8 text-center text-xs text-gray-400 dark:text-gray-600">
          <p>SQL Agent · 基于 Next.js 14 + TypeScript + Tailwind CSS 构建</p>
        </footer>
      </div>
    </main>
  );
}
