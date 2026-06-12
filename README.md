# AI DAM — AI-Powered Digital Asset Management

> 基于 AI 的数字资产管理系统（Digital Asset Management），为维京游轮提供素材智能标签、自然语言检索和 AI 辅助编辑能力。

## ✨ 功能概览

### 📚 媒体素材库（Media Library）
- 多格式素材上传与管理（图片、视频、音频、文档）
- AI 自动打标：场景识别、物体检测、情感分析、OCR 文字提取
- 自然语言智能检索（如"夕阳下的游轮甲板"）
- 多维度筛选与排序
- 批量操作与收藏管理

### 🎨 AI 编辑器（AI Editor）
- 智能裁剪与尺寸适配
- AI 背景替换与风格迁移
- 文案自动生成（多语言支持）
- 一键生成社交媒体海报
- 编辑历史与版本回溯

### ⚙️ 运营后台（Admin Panel）
- 素材审核与状态管理
- 标签体系管理（层级标签、同义词、权重）
- 用户权限与角色管理
- 数据统计与分析看板
- 系统配置与 AI 模型参数调整

## 🏗️ 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | React 18 + TypeScript |
| 构建 | Vite 6 |
| 样式 | Tailwind CSS 3 |
| UI 组件 | shadcn/ui (Radix UI) |
| 图标 | Lucide React |
| 动画 | Framer Motion |
| 路由 | React Router v7 |
| 图表 | Recharts |

## 🚀 快速开始

### 环境要求
- Node.js >= 18
- pnpm >= 8

### 安装与启动

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build

# 预览构建结果
pnpm preview
```

### 页面路由

| 路径 | 页面 | 说明 |
|------|------|------|
| `/` | 媒体素材库 | 用户端素材浏览与检索 |
| `/editor` | AI 编辑器 | 素材 AI 处理与二次编辑 |
| `/admin` | 运营后台 | 素材/标签/用户管理 |

## 📁 项目结构

```
ai-dam/
├── public/                  # 静态资源
├── src/
│   ├── components/
│   │   └── ui/              # shadcn/ui 基础组件
│   ├── hooks/               # 自定义 Hooks
│   ├── lib/                 # 工具函数
│   ├── pages/
│   │   ├── MediaLibrary.tsx # 媒体素材库页面
│   │   ├── AIEditor.tsx     # AI 编辑器页面
│   │   └── AdminPanel.tsx   # 运营后台页面
│   ├── App.tsx              # 路由入口
│   ├── main.tsx             # 应用入口
│   └── index.css            # 全局样式
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 📄 License

MIT
