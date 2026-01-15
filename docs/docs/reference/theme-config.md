---
title: 主题配置
description: VitePress默认主题配置参考
---

# 主题配置

本文档详细介绍VitePress默认主题的所有配置选项，帮助你定制网站的外观和行为。

## 基本配置

### 网站标识

#### `logo`
- **类型**: `string`
- **默认值**: `undefined`

导航栏中显示的logo图片路径。

```typescript
export default {
  themeConfig: {
    logo: '/logo.svg'
  }
}
```

#### `siteTitle`
- **类型**: `string | false`
- **默认值**: `config.title`

自定义导航栏标题。设置为`false`可以禁用标题。

```typescript
export default {
  themeConfig: {
    siteTitle: '我的技术博客'
  }
}
```

## 导航配置

### 导航栏

#### `nav`
- **类型**: `NavItem[]`

配置导航栏菜单项。

```typescript
interface NavItem {
  text: string
  link?: string
  items?: NavItem[]
  activeMatch?: string
  target?: string
  rel?: string
}
```

**基本用法**：
```typescript
export default {
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '指南', link: '/guide/' },
      { text: '关于', link: '/about' }
    ]
  }
}
```

**下拉菜单**：
```typescript
export default {
  themeConfig: {
    nav: [
      {
        text: '更多',
        items: [
          { text: 'GitHub', link: 'https://github.com' },
          { text: '更新日志', link: '/changelog' }
        ]
      }
    ]
  }
}
```

**嵌套下拉菜单**：
```typescript
export default {
  themeConfig: {
    nav: [
      {
        text: '资源',
        items: [
          {
            text: '学习资源',
            items: [
              { text: '官方文档', link: '/docs/' },
              { text: '教程', link: '/tutorials/' }
            ]
          },
          {
            text: '工具',
            items: [
              { text: '在线编辑器', link: '/editor/' },
              { text: '代码生成器', link: '/generator/' }
            ]
          }
        ]
      }
    ]
  }
}
```

#### `activeMatch`

用于匹配当前激活的导航项：

```typescript
export default {
  themeConfig: {
    nav: [
      {
        text: '指南',
        link: '/guide/getting-started',
        activeMatch: '/guide/' // 当路径包含 /guide/ 时激活
      }
    ]
  }
}
```

### 侧边栏

#### `sidebar`
- **类型**: `Sidebar`

配置侧边栏。

```typescript
type Sidebar = SidebarItem[] | SidebarMulti

interface SidebarItem {
  text: string
  link?: string
  items?: SidebarItem[]
  collapsed?: boolean
}

interface SidebarMulti {
  [path: string]: SidebarItem[]
}
```

**单一侧边栏**：
```typescript
export default {
  themeConfig: {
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
}
```

**多个侧边栏**：
```typescript
export default {
  themeConfig: {
    sidebar: {
      '/guide/': [
        {
          text: '指南',
          items: [
            { text: '快速开始', link: '/guide/getting-started' },
            { text: '配置', link: '/guide/configuration' }
          ]
        }
      ],
      '/api/': [
        {
          text: 'API参考',
          items: [
            { text: '基础API', link: '/api/basic' },
            { text: '高级API', link: '/api/advanced' }
          ]
        }
      ]
    }
  }
}
```

**可折叠侧边栏**：
```typescript
export default {
  themeConfig: {
    sidebar: [
      {
        text: '基础',
        collapsed: false, // 默认展开
        items: [
          { text: '介绍', link: '/intro' }
        ]
      },
      {
        text: '进阶',
        collapsed: true, // 默认折叠
        items: [
          { text: '高级特性', link: '/advanced' }
        ]
      }
    ]
  }
}
```

## 社交链接

#### `socialLinks`
- **类型**: `SocialLink[]`

配置社交媒体链接。

```typescript
interface SocialLink {
  icon: SocialLinkIcon
  link: string
  ariaLabel?: string
}

type SocialLinkIcon = 
  | 'discord'
  | 'facebook'
  | 'github'
  | 'instagram'
  | 'linkedin'
  | 'mastodon'
  | 'slack'
  | 'twitter'
  | 'youtube'
  | { svg: string }
```

**内置图标**：
```typescript
export default {
  themeConfig: {
    socialLinks: [
      { icon: 'github', link: 'https://github.com/username' },
      { icon: 'twitter', link: 'https://twitter.com/username' },
      { icon: 'discord', link: 'https://discord.gg/invite' }
    ]
  }
}
```

**自定义SVG图标**：
```typescript
export default {
  themeConfig: {
    socialLinks: [
      {
        icon: {
          svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="..."/></svg>'
        },
        link: 'https://example.com',
        ariaLabel: '自定义链接'
      }
    ]
  }
}
```

## 页脚配置

#### `footer`
- **类型**: `Footer`

配置页面底部的页脚。

```typescript
interface Footer {
  message?: string
  copyright?: string
}
```

```typescript
export default {
  themeConfig: {
    footer: {
      message: '基于 MIT 许可发布',
      copyright: 'Copyright © 2025 胡纪康'
    }
  }
}
```

## 编辑链接

#### `editLink`
- **类型**: `EditLink`

配置"编辑此页"链接。

```typescript
interface EditLink {
  pattern: string
  text?: string
}
```

```typescript
export default {
  themeConfig: {
    editLink: {
      pattern: 'https://github.com/username/repo/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页'
    }
  }
}
```

## 最后更新时间

#### `lastUpdated`
- **类型**: `LastUpdatedOptions`

配置最后更新时间的显示。

```typescript
interface LastUpdatedOptions {
  text?: string
  formatOptions?: Intl.DateTimeFormatOptions
}
```

```typescript
export default {
  themeConfig: {
    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'medium'
      }
    }
  }
}
```

## 搜索配置

#### `search`
- **类型**: `SearchOptions`

配置搜索功能。

```typescript
type SearchOptions = AlgoliaSearchOptions | LocalSearchOptions

interface LocalSearchOptions {
  provider: 'local'
  options?: {
    translations?: {
      button?: {
        buttonText?: string
        buttonAriaLabel?: string
      }
      modal?: {
        noResultsText?: string
        resetButtonTitle?: string
        footer?: {
          selectText?: string
          navigateText?: string
        }
      }
    }
  }
}
```

**本地搜索**：
```typescript
export default {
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
}
```

**Algolia搜索**：
```typescript
export default {
  themeConfig: {
    search: {
      provider: 'algolia',
      options: {
        appId: 'YOUR_APP_ID',
        apiKey: 'YOUR_API_KEY',
        indexName: 'YOUR_INDEX_NAME',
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
```

## 首页配置

### Hero区域

首页的hero区域可以通过frontmatter配置：

```markdown
---
layout: home

hero:
  name: "VitePress"
  text: "Vite & Vue 驱动的静态网站生成器"
  tagline: 简洁、快速、强大
  image:
    src: /logo-large.png
    alt: VitePress
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/getting-started
    - theme: alt
      text: 在GitHub上查看
      link: https://github.com/vuejs/vitepress
---
```

### Features区域

```markdown
---
layout: home

features:
  - title: 专注内容
    details: 只需 Markdown 即可轻松创建美观的文档网站
    icon: 📝
  - title: Vite 驱动
    details: 享受 Vite 的开发体验，即时服务器启动和闪电般的热更新
    icon: ⚡
  - title: Vue 增强
    details: 在 Markdown 中使用 Vue 语法和组件，或使用 Vue 组件开发自定义主题
    icon: 🛠️
---
```

## 外观定制

### 颜色主题

#### `appearance`
- **类型**: `boolean | 'dark' | 'force-dark'`
- **默认值**: `true`

控制深色模式的行为：

```typescript
export default {
  themeConfig: {
    appearance: true, // 允许用户切换主题
    // appearance: 'dark', // 默认深色模式
    // appearance: 'force-dark', // 强制深色模式
  }
}
```

### 自定义CSS变量

可以通过CSS变量自定义主题颜色：

```css
/* .vitepress/theme/custom.css */
:root {
  /* 品牌色 */
  --vp-c-brand: #3498db;
  --vp-c-brand-light: #5dade2;
  --vp-c-brand-dark: #2980b9;
  --vp-c-brand-darker: #21618c;
  
  /* 背景色 */
  --vp-c-bg: #ffffff;
  --vp-c-bg-alt: #f6f6f7;
  --vp-c-bg-elv: #ffffff;
  
  /* 文本色 */
  --vp-c-text-1: #213547;
  --vp-c-text-2: #476582;
  --vp-c-text-3: #7c8b9c;
  
  /* 边框色 */
  --vp-c-divider: #e2e2e3;
  --vp-c-border: #c2c2c4;
}

/* 深色模式 */
.dark {
  --vp-c-bg: #1b1b1f;
  --vp-c-bg-alt: #161618;
  --vp-c-bg-elv: #202127;
  
  --vp-c-text-1: rgba(255, 255, 245, 0.86);
  --vp-c-text-2: rgba(235, 235, 245, 0.6);
  --vp-c-text-3: rgba(235, 235, 245, 0.38);
  
  --vp-c-divider: rgba(84, 84, 88, 0.65);
  --vp-c-border: rgba(82, 82, 89, 0.68);
}
```

## 国际化

### 多语言配置

```typescript
export default {
  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN'
    },
    en: {
      label: 'English',
      lang: 'en-US',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'Guide', link: '/en/guide/' }
        ]
      }
    }
  }
}
```

## 完整配置示例

```typescript
import { defineConfig } from 'vitepress'

export default defineConfig({
  themeConfig: {
    // 网站标识
    logo: '/logo.svg',
    siteTitle: '胡纪康的技术博客',
    
    // 导航栏
    nav: [
      { text: '首页', link: '/' },
      { text: '关于我', link: '/about' },
      {
        text: '博客',
        items: [
          { text: '技术文章', link: '/blog/tech/' },
          { text: '学习笔记', link: '/blog/notes/' }
        ]
      },
      { text: '项目', link: '/projects' },
      { text: '文档', link: '/docs/' }
    ],
    
    // 侧边栏
    sidebar: {
      '/docs/': [
        {
          text: '指南',
          collapsed: false,
          items: [
            { text: '快速开始', link: '/docs/guide/getting-started' },
            { text: '配置', link: '/docs/guide/configuration' }
          ]
        },
        {
          text: '参考',
          collapsed: false,
          items: [
            { text: 'API', link: '/docs/reference/api' },
            { text: '主题配置', link: '/docs/reference/theme-config' }
          ]
        }
      ]
    },
    
    // 社交链接
    socialLinks: [
      { icon: 'github', link: 'https://github.com/hujikang' },
      { icon: 'twitter', link: 'https://twitter.com/hujikang' }
    ],
    
    // 页脚
    footer: {
      message: '基于 MIT 许可发布',
      copyright: 'Copyright © 2025 胡纪康'
    },
    
    // 编辑链接
    editLink: {
      pattern: 'https://github.com/hujikang/my-blog/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页'
    },
    
    // 最后更新时间
    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'medium'
      }
    },
    
    // 搜索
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
    },
    
    // 外观
    appearance: true
  }
})
```

## 高级定制

### 自定义组件

可以在主题中注册全局组件：

```typescript
// .vitepress/theme/index.ts
import DefaultTheme from 'vitepress/theme'
import MyComponent from './components/MyComponent.vue'

export default {
  ...DefaultTheme,
  enhanceApp({ app }) {
    app.component('MyComponent', MyComponent)
  }
}
```

### 布局插槽

使用布局插槽添加自定义内容：

```vue
<!-- .vitepress/theme/Layout.vue -->
<template>
  <Layout>
    <template #nav-bar-content-after>
      <div class="custom-nav-content">
        <!-- 自定义导航内容 -->
      </div>
    </template>
    
    <template #sidebar-nav-before>
      <div class="custom-sidebar-content">
        <!-- 自定义侧边栏内容 -->
      </div>
    </template>
  </Layout>
</template>

<script setup>
import DefaultTheme from 'vitepress/theme'
const { Layout } = DefaultTheme
</script>
```

通过这些配置选项，你可以完全定制VitePress网站的外观和行为，创建一个独特的用户体验。
