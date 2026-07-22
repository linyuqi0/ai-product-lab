# AI Product Lab

> AI产品开源生态 - 让每个人都能用上好用的AI工具，让AI真正提升生产力

## 项目导航

本仓库采用 Monorepo 架构，所有子项目位于各自目录下，可独立构建部署。

| 子项目 | 说明 | 在线访问 |
|--------|------|---------|
| [portal](./portal) | 生态门户导航站 | [访问](https://linyuqi0.github.io/ai-product-lab/portal/) |
| [prompt-box](./prompt-box) | AI提示词管理平台 | [访问](https://linyuqi0.github.io/ai-product-lab/prompt-box/) |
| [prd-generator](./prd-generator) | PRD文档AI生成器 | [访问](https://linyuqi0.github.io/ai-product-lab/prd-generator/) |
| [ai-toolkit](./ai-toolkit) | 在线工具集 | [访问](https://linyuqi0.github.io/ai-product-lab/ai-toolkit/) |
| [research-agent](./research-agent) | 竞品调研Agent | [访问](https://linyuqi0.github.io/ai-product-lab/research-agent/) |
| [userstory-agent](./userstory-agent) | 用户故事Agent | [访问](https://linyuqi0.github.io/ai-product-lab/userstory-agent/) |
| [roadmap-agent](./roadmap-agent) | 路线图Agent | [访问](https://linyuqi0.github.io/ai-product-lab/roadmap-agent/) |
| [sql-agent](./sql-agent) | SQL生成Agent | [访问](https://linyuqi0.github.io/ai-product-lab/sql-agent/) |
| [analysis-agent](./analysis-agent) | 数据分析Agent | [访问](https://linyuqi0.github.io/ai-product-lab/analysis-agent/) |

## 目录结构

```
ai-product-lab/
├── portal/              # 生态门户导航站
├── prompt-box/          # Prompt管理平台
├── prd-generator/       # PRD文档生成器
├── ai-toolkit/          # 在线工具集
├── research-agent/      # 竞品调研Agent
├── userstory-agent/     # 用户故事Agent
├── roadmap-agent/       # 路线图Agent
├── sql-agent/           # SQL生成Agent
├── analysis-agent/      # 数据分析Agent
├── .github/workflows/   # GitHub Actions 部署配置
└── README.md
```

## 技术栈

- **Next.js** 14 (App Router, 静态导出)
- **TypeScript**
- **Tailwind CSS** 3
- **pnpm** 包管理器

## 本地开发

```bash
# 克隆仓库
git clone https://github.com/linyuqi0/ai-product-lab.git
cd ai-product-lab

# 进入任意子项目目录
cd portal

# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build
```

## 部署

推送代码到 `main` 分支后，GitHub Actions 会自动构建所有子项目并部署到 GitHub Pages。

访问地址：https://linyuqi0.github.io/ai-product-lab/

## License

MIT
