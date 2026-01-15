---
title: 配置指南
description: VitePress配置详解
---

# 配置指南

本指南将详细介绍VitePress的配置选项，帮助你定制自己的网站。

## 配置文件

VitePress的配置文件位于`docs/.vitepress/config.mts`（或`.js`、`.ts`），这是整个网站的核心配置文件。

## 基本配置

### 站点元数据

```typescript
import { defineConfig } from 'vitepress'

export default defineConfig({
  // 网站标题
  title: '我的VitePress网站',
  
  // 网站描述
  description: '一个使用VitePress搭建的技术博客',
  
  // 网站语言
  lang: 'zh-CN',
  
  // 基础URL路径
  base: '/',
  
  // 输出目录
  outDir: '../dist',
  
  // 源文件目录
  srcDir: '.',
  
  // 是否显示最后更新时间
  lastUpdated: true
})
```

### 头部配置

```typescript
export default defineConfig({
  head: [
    // 设置favicon
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    
    // 添加meta标签
    ['meta', { name: 'author', content: '胡纪康' }],
    ['meta', { name: 'keywords', content: 'VitePress, Vue, 前端开发' }],
    
    // 添加外部样式
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap' }],
    
    // 添加脚本
    ['script', { src: 'https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID', async: '' }]
  ]
})
```

## 主题配置

### 导航栏配置

```typescript
export default defineConfig({
  themeConfig: {
    // 网站logo
    logo: '/logo.svg',
    
    // 网站标题（会覆盖全局title）
    siteTitle: '我的技术博客',
    
    // 导航菜单
    nav: [
      { text: '首页', link: '/' },
      { text: '关于我', link: '/about' },
      
      // 下拉菜单
      {
        text: '博客',
        items: [
          { text: '技术文章', link: '/blog/tech/' },
          { text: '生活随笔', link: '/blog/life/' }
        ]
      },
      
      // 外部链接
      { text: 'GitHub', link: 'https://github.com/username' }
    ]
  }
})
```

### 侧边栏配置

```typescript
export default defineConfig({
  themeConfig: {
    sidebar: {
      // 指南部分的侧边栏
      '/guide/': [
        {
          text: '开始',
          collapsed: false,
          items: [
            { text: '快速开始', link: '/guide/getting-started' },
            { text: '安装', link: '/guide/installation' },
            { text: '配置', link: '/guide/configuration' }
          ]
        },
        {
          text: '进阶',
          collapsed: false,
          items: [
            { text: '主题定制', link: '/guide/theming' },
            { text: '部署', link: '/guide/deployment' }
          ]
        }
      ],
      
      // 博客部分的侧边栏
      '/blog/': [
        {
          text: '最新文章',
          items: [
            { text: '我的第一篇博客', link: '/blog/first-post' },
            { text: 'VitePress使用心得', link: '/blog/vitepress-tips' }
          ]
        }
      ]
    }
  }
})
```

### 社交链接

```typescript
export default defineConfig({
  themeConfig: {
    socialLinks: [
      { icon: 'github', link: 'https://github.com/username' },
      { icon: 'twitter', link: 'https://twitter.com/username' },
      { icon: 'discord', link: 'https://discord.gg/invite' },
      
      // 自定义图标
      {
        icon: {
          svg: '<svg>...</svg>'
        },
        link: 'https://example.com'
      }
    ]
  }
})
```

### 页脚配置

```typescript
export default defineConfig({
  themeConfig: {
    footer: {
      message: '基于 MIT 许可发布',
      copyright: 'Copyright © 2025 胡纪康'
    }
  }
})
```

## 搜索配置

### 本地搜索

```typescript
export default defineConfig({
  themeConfig: {
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档'
          },
          modal: {
            noResultsText: '无法找到相关结果',
            resetButtonTitle: '清除查询条件',
            footer: {
              selectText: '选择',
              navigateText: '切换'
            }
          }
        }
      }
    }
  }
})
```

### Algolia搜索

```typescript
export default defineConfig({
  themeConfig: {
    search: {
      provider: 'algolia',
      options: {
        appId: 'YOUR_APP_ID',
        apiKey: 'YOUR_API_KEY',
        indexName: 'YOUR_INDEX_NAME',
        locales: {
          zh: {
            placeholder: '搜索文档',
            translations: {
              button: {
                buttonText: '搜索文档'
              }
            }
          }
        }
      }
    }
  }
})
```

## Markdown配置

### 代码块配置

```typescript
export default defineConfig({
  markdown: {
    // 显示行号
    lineNumbers: true,
    
    // 代码块主题
    theme: {
      light: 'github-light',
      dark: 'github-dark'
    },
    
    // 配置代码高亮
    config: (md) => {
      // 使用markdown-it插件
      md.use(require('markdown-it-xxx'))
    }
  }
})
```

### 数学公式支持

```typescript
export default defineConfig({
  markdown: {
    math: true
  }
})
```

## 构建配置

### Vite配置

```typescript
import { defineConfig } from 'vitepress'

export default defineConfig({
  vite: {
    // Vite配置选项
    server: {
      port: 3000,
      host: true
    },
    build: {
      minify: 'terser',
      chunkSizeWarningLimit: 1000
    },
    define: {
      __VUE_OPTIONS_API__: false
    }
  }
})
```

### 构建钩子

```typescript
export default defineConfig({
  buildEnd: (siteConfig) => {
    // 构建结束后的钩子
    console.log('构建完成！')
  },
  
  transformHead: (context) => {
    // 转换head标签
    return []
  },
  
  transformHtml: (code, id, context) => {
    // 转换HTML
    return code
  }
})
```

## 国际化配置

```typescript
export default defineConfig({
  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      title: '我的VitePress网站',
      description: '中文描述'
    },
    en: {
      label: 'English',
      lang: 'en-US',
      title: 'My VitePress Site',
      description: 'English description',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'About', link: '/en/about' }
        ]
      }
    }
  }
})
```

## PWA配置

```typescript
export default defineConfig({
  pwa: {
    mode: 'development',
    base: '/',
    scope: '/',
    includeAssets: ['favicon.ico'],
    manifest: {
      name: '我的VitePress网站',
      short_name: 'VitePress',
      theme_color: '#ffffff',
      icons: [
        {
          src: '/pwa-192x192.png',
          sizes: '192x192',
          type: 'image/png'
        }
      ]
    },
    workbox: {
      globPatterns: ['**/*.{js,css,html,png,svg,ico}']
    }
  }
})
```

## 完整配置示例

```typescript
import { defineConfig } from 'vitepress'

export default defineConfig({
  // 基本配置
  title: '胡纪康的个人网站',
  description: '一个专注于Web开发的技术博客',
  lang: 'zh-CN',
  base: '/',
  lastUpdated: true,
  
  // 头部配置
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ['meta', { name: 'author', content: '胡纪康' }],
    ['meta', { name: 'keywords', content: 'VitePress, Vue, 前端开发, 技术博客' }]
  ],
  
  // 主题配置
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: '胡纪康的技术博客',
    
    nav: [
      { text: '首页', link: '/' },
      { text: '关于我', link: '/about' },
      { text: '博客', link: '/blog/' },
      { text: '项目', link: '/projects' },
      { text: '文档', link: '/docs/' }
    ],
    
    sidebar: {
      '/docs/': [
        {
          text: '指南',
          items: [
            { text: '快速开始', link: '/docs/guide/getting-started' },
            { text: '配置', link: '/docs/guide/configuration' }
          ]
        },
        {
          text: '参考',
          items: [
            { text: 'API', link: '/docs/reference/api' },
            { text: '主题配置', link: '/docs/reference/theme-config' }
          ]
        }
      ]
    },
    
    socialLinks: [
      { icon: 'github', link: 'https://github.com/hujikang' }
    ],
    
    footer: {
      message: '基于 MIT 许可发布',
      copyright: 'Copyright © 2025 胡纪康'
    },
    
    search: {
      provider: 'local'
    }
  },
  
  // Markdown配置
  markdown: {
    lineNumbers: true,
    theme: {
      light: 'github-light',
      dark: 'github-dark'
    }
  },
  
  // Vite配置
  vite: {
    server: {
      port: 5173
    }
  }
})
```

## 配置技巧

### 1. 环境变量

```typescript
export default defineConfig({
  title: process.env.NODE_ENV === 'production' ? '生产环境标题' : '开发环境标题'
})
```

### 2. 动态配置

```typescript
export default defineConfig(async () => {
  const data = await fetchSomeData()
  
  return {
    title: data.title,
    description: data.description
  }
})
```

### 3. 配置验证

```typescript
export default defineConfig({
  // 使用TypeScript获得类型检查
  title: '我的网站',
  themeConfig: {
    nav: [
      // TypeScript会检查这里的类型
      { text: '首页', link: '/' }
    ]
  }
})
```

## 常见问题

### Q: 如何修改默认端口？

A: 在vite配置中设置：

```typescript
export default defineConfig({
  vite: {
    server: {
      port: 3000
    }
  }
})
```

### Q: 如何添加自定义CSS？

A: 创建主题文件并导入CSS：

```typescript
// docs/.vitepress/theme/index.ts
import DefaultTheme from 'vitepress/theme'
import './custom.css'

export default DefaultTheme
```

### Q: 如何配置多语言？

A: 使用locales配置：

```typescript
export default defineConfig({
  locales: {
    root: { lang: 'zh-CN' },
    en: { lang: 'en-US' }
  }
})
```

通过合理的配置，你可以打造一个功能完善、体验优秀的VitePress网站！
