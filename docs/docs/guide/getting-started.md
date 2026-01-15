---
title: 快速开始
description: VitePress快速入门指南
---

# 快速开始

欢迎来到VitePress快速入门指南！本指南将帮助你快速搭建一个VitePress网站。

## 什么是VitePress？

VitePress是一个基于Vite的静态网站生成器，专为技术文档而设计。它具有以下特点：

- ⚡ **极快的构建速度** - 基于Vite，提供闪电般的开发体验
- 📝 **Markdown友好** - 支持丰富的Markdown扩展语法
- 🎨 **主题定制** - 灵活的主题系统，易于定制
- 📱 **响应式设计** - 默认支持移动端适配
- 🔍 **SEO优化** - 内置SEO优化功能

## 环境要求

在开始之前，请确保你的开发环境满足以下要求：

- **Node.js** 版本 >= 16.0.0
- **npm** 或 **yarn** 包管理器
- 代码编辑器（推荐VS Code）

检查Node.js版本：

```bash
node --version
npm --version
```

## 安装步骤

### 1. 创建项目目录

```bash
# 创建项目目录
mkdir my-vitepress-site
cd my-vitepress-site

# 初始化npm项目
npm init -y
```

### 2. 安装VitePress

```bash
# 安装VitePress
npm install vitepress@latest

# 或者使用yarn
yarn add vitepress
```

### 3. 创建基本目录结构

```bash
# 创建docs目录
mkdir docs

# 创建配置目录
mkdir docs/.vitepress
```

### 4. 配置package.json脚本

在`package.json`中添加以下脚本：

```json
{
  "scripts": {
    "docs:dev": "vitepress dev docs",
    "docs:build": "vitepress build docs",
    "docs:preview": "vitepress preview docs"
  }
}
```

### 5. 创建配置文件

创建`docs/.vitepress/config.mts`文件：

```typescript
import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '我的VitePress网站',
  description: '一个使用VitePress搭建的网站',
  
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '指南', link: '/guide/' },
      { text: '关于', link: '/about' }
    ],
    
    sidebar: [
      {
        text: '指南',
        items: [
          { text: '快速开始', link: '/guide/getting-started' },
          { text: '配置', link: '/guide/configuration' }
        ]
      }
    ]
  }
})
```

### 6. 创建首页

创建`docs/index.md`文件：

```markdown
---
layout: home

hero:
  name: "我的VitePress网站"
  text: "快速、简洁、强大"
  tagline: 使用VitePress搭建的现代化网站
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/getting-started
    - theme: alt
      text: 查看GitHub
      link: https://github.com

features:
  - title: 极快的构建速度
    details: 基于Vite，提供闪电般的开发体验
  - title: Markdown友好
    details: 支持丰富的Markdown扩展语法
  - title: 主题定制
    details: 灵活的主题系统，易于定制
---
```

## 启动开发服务器

现在你可以启动开发服务器了：

```bash
npm run docs:dev
```

打开浏览器访问 `http://localhost:5173`，你应该能看到你的VitePress网站！

## 项目结构

一个典型的VitePress项目结构如下：

```
my-vitepress-site/
├── docs/
│   ├── .vitepress/
│   │   ├── config.mts          # 配置文件
│   │   └── theme/              # 主题文件夹
│   │       ├── index.ts        # 主题入口
│   │       └── custom.css      # 自定义样式
│   ├── guide/                  # 指南目录
│   │   ├── getting-started.md  # 快速开始
│   │   └── configuration.md    # 配置说明
│   ├── index.md               # 首页
│   └── about.md               # 关于页面
├── package.json
└── README.md
```

## 基本概念

### 路由

VitePress使用基于文件的路由系统：

- `docs/index.md` → `/`
- `docs/about.md` → `/about`
- `docs/guide/getting-started.md` → `/guide/getting-started`

### Frontmatter

每个Markdown文件可以包含YAML frontmatter：

```markdown
---
title: 页面标题
description: 页面描述
layout: doc
---

# 页面内容
```

### 导航配置

在配置文件中设置导航：

```typescript
themeConfig: {
  nav: [
    { text: '首页', link: '/' },
    { text: '指南', link: '/guide/' },
    {
      text: '更多',
      items: [
        { text: 'GitHub', link: 'https://github.com' },
        { text: '博客', link: '/blog/' }
      ]
    }
  ]
}
```

## 下一步

恭喜！你已经成功创建了一个VitePress网站。接下来你可以：

1. [学习配置选项](/docs/guide/configuration) - 了解更多配置选项
2. [自定义主题](/docs/reference/theme-config) - 定制网站外观
3. [部署网站](/docs/guide/deployment) - 将网站部署到生产环境

## 常见问题

### Q: 如何添加新页面？

A: 在`docs`目录下创建新的Markdown文件即可。文件路径会自动成为URL路径。

### Q: 如何修改网站标题？

A: 在`config.mts`文件中修改`title`字段。

### Q: 如何添加自定义样式？

A: 创建`docs/.vitepress/theme/custom.css`文件，并在主题入口文件中导入。

### Q: 构建后的文件在哪里？

A: 运行`npm run docs:build`后，构建文件会生成在`docs/.vitepress/dist`目录中。

## 获取帮助

如果你遇到问题，可以通过以下方式获取帮助：

- 📖 [VitePress官方文档](https://vitepress.dev/)
- 🐛 [GitHub Issues](https://github.com/vuejs/vitepress/issues)
- 💬 [Vue.js社区](https://discord.com/invite/vue)

祝你使用VitePress愉快！🎉
