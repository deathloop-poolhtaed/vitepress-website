---
title: VitePress建站实践经验分享
description: 从零开始搭建VitePress网站的完整指南
date: 2025-01-14
tags: ['VitePress', '建站经验', '技术分享']
---

# VitePress建站实践经验分享

作为一名Web开发学习者，我最近完成了使用VitePress搭建个人网站的实践项目。在这篇文章中，我将分享整个建站过程中的经验和心得。

## 项目背景

这是我在Web开发课程中的第三个实践项目，前两个项目分别是：
1. 使用HTML构建个人主页
2. 使用CSS优化个人主页

通过前两个项目，我已经掌握了HTML和CSS的基础知识，现在是时候学习现代化的静态网站生成工具了。

## 技术选型

### 为什么选择VitePress？

在调研了多个静态网站生成器后，我选择VitePress的原因：

| 特性 | VitePress | Hexo | VuePress | Gatsby |
|------|-----------|------|----------|--------|
| 构建速度 | ⚡ 极快 | 🐌 较慢 | 🚀 快 | 🐌 较慢 |
| 学习曲线 | 📈 平缓 | 📈 平缓 | 📈 中等 | 📊 陡峭 |
| Vue生态 | ✅ 原生支持 | ❌ 不支持 | ✅ 支持 | ❌ React生态 |
| 文档质量 | 📚 优秀 | 📖 良好 | 📚 优秀 | 📖 良好 |

## 实践过程

### 1. 环境准备

```bash
# 检查Node.js版本
node --version  # 需要 >= 16.0.0

# 创建项目目录
mkdir vitepress-site
cd vitepress-site

# 初始化项目
npm init -y
```

### 2. 安装VitePress

```bash
# 安装VitePress
npm install vitepress@latest

# 创建基本目录结构
mkdir docs
mkdir docs/.vitepress
```

### 3. 配置文件设置

创建`docs/.vitepress/config.mts`配置文件是关键步骤：

```typescript
import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '胡纪康的个人网站',
  description: '一个专注于Web开发的技术博客',
  
  // 主题配置
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '关于我', link: '/about' },
      { text: '博客', link: '/blog/' },
      { text: '项目', link: '/projects' },
      { text: '文档', link: '/docs/' }
    ],
    
    sidebar: {
      '/blog/': [
        {
          text: '博客文章',
          items: [
            { text: '我的第一篇博客', link: '/blog/first-post' },
            { text: 'VitePress建站经验', link: '/blog/vitepress-experience' }
          ]
        }
      ]
    },
    
    socialLinks: [
      { icon: 'github', link: 'https://github.com/hujikang' }
    ]
  }
})
```

### 4. 主题定制

VitePress允许我们自定义主题样式：

```css
/* docs/.vitepress/theme/custom.css */
:root {
  --vp-c-brand: #3498db;
  --vp-c-brand-light: #5dade2;
  --vp-c-brand-dark: #2980b9;
}

/* 自定义首页样式 */
.VPHome .name {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

## 遇到的问题与解决方案

### 问题1：配置文件类型错误

**问题描述**：初始使用`.js`扩展名导致TypeScript类型提示失效

**解决方案**：使用`.mts`扩展名，获得完整的TypeScript支持

### 问题2：侧边栏导航不显示

**问题描述**：博客页面的侧边栏导航没有正确显示

**解决方案**：确保侧边栏配置的路径与实际文件路径匹配

```typescript
sidebar: {
  '/blog/': [  // 注意路径要以 / 结尾
    {
      text: '博客文章',
      items: [
        { text: '文章标题', link: '/blog/article-name' }
      ]
    }
  ]
}
```

### 问题3：自定义样式不生效

**问题描述**：在`custom.css`中定义的样式没有应用到页面

**解决方案**：确保在主题入口文件中正确导入CSS文件

```typescript
// docs/.vitepress/theme/index.ts
import DefaultTheme from 'vitepress/theme'
import './custom.css'

export default DefaultTheme
```

## 最佳实践总结

### 1. 文件组织结构

```
docs/
├── .vitepress/
│   ├── config.mts          # 主配置文件
│   └── theme/
│       ├── index.ts        # 主题入口
│       └── custom.css      # 自定义样式
├── blog/                   # 博客文章目录
├── projects/               # 项目展示目录
├── docs/                   # 文档目录
├── about.md               # 关于页面
└── index.md               # 首页
```

### 2. Markdown写作技巧

- 使用frontmatter设置页面元数据
- 合理使用标题层级
- 添加代码块语法高亮
- 使用表格和列表增强可读性

### 3. 性能优化

- 图片使用WebP格式
- 启用Gzip压缩
- 合理使用缓存策略

## 学习收获

通过这次VitePress建站实践，我获得了以下收获：

1. **现代化工具链理解**：深入了解了基于Vite的现代前端工具链
2. **静态网站生成原理**：理解了SSG的工作原理和优势
3. **Markdown进阶应用**：掌握了Markdown的扩展语法和最佳实践
4. **配置管理能力**：学会了复杂项目的配置管理方法

## 未来规划

1. **内容丰富**：持续更新技术博客，分享学习心得
2. **功能扩展**：添加评论系统、搜索功能、RSS订阅
3. **性能优化**：进一步优化网站加载速度和SEO
4. **自动化部署**：配置CI/CD流水线，实现自动化部署

## 总结

VitePress是一个优秀的静态网站生成器，特别适合技术博客和文档网站。它的学习曲线平缓，但功能强大，是现代Web开发者的理想选择。

如果你也在考虑搭建自己的技术博客，我强烈推荐尝试VitePress。相信通过实践，你也能体会到它的魅力！

---

*本文记录了我的VitePress建站完整过程，希望对同样在学习Web开发的朋友有所帮助。*
