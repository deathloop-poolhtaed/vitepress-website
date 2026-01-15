---
title: API参考
description: VitePress API完整参考文档
---

# API参考

本文档提供VitePress的完整API参考，包括配置选项、主题API和运行时API。

## 配置API

### 站点配置

#### `title`
- **类型**: `string`
- **默认值**: `VitePress`

网站标题，会显示在浏览器标签页和导航栏中。

```typescript
export default {
  title: '我的VitePress网站'
}
```

#### `description`
- **类型**: `string`
- **默认值**: `A VitePress site`

网站描述，用于SEO和社交媒体分享。

```typescript
export default {
  description: '一个使用VitePress搭建的技术博客'
}
```

#### `base`
- **类型**: `string`
- **默认值**: `/`

网站的基础URL路径。如果你的网站部署在子路径下，需要设置此选项。

```typescript
export default {
  base: '/my-project/'
}
```

#### `lang`
- **类型**: `string`
- **默认值**: `en-US`

网站的语言设置，用于HTML的`lang`属性。

```typescript
export default {
  lang: 'zh-CN'
}
```

#### `head`
- **类型**: `HeadConfig[]`
- **默认值**: `[]`

额外的HTML头部标签。

```typescript
export default {
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ['meta', { name: 'theme-color', content: '#3eaf7c' }]
  ]
}
```

### 主题配置

#### `themeConfig.nav`
- **类型**: `NavItem[]`

导航栏配置。

```typescript
interface NavItem {
  text: string
  link?: string
  items?: NavItem[]
  activeMatch?: string
}
```

示例：
```typescript
export default {
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '指南', link: '/guide/' },
      {
        text: '更多',
        items: [
          { text: 'GitHub', link: 'https://github.com' }
        ]
      }
    ]
  }
}
```

#### `themeConfig.sidebar`
- **类型**: `Sidebar`

侧边栏配置。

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

示例：
```typescript
export default {
  themeConfig: {
    sidebar: {
      '/guide/': [
        {
          text: '指南',
          items: [
            { text: '快速开始', link: '/guide/getting-started' }
          ]
        }
      ]
    }
  }
}
```

#### `themeConfig.socialLinks`
- **类型**: `SocialLink[]`

社交链接配置。

```typescript
interface SocialLink {
  icon: SocialLinkIcon
  link: string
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

#### `themeConfig.footer`
- **类型**: `Footer`

页脚配置。

```typescript
interface Footer {
  message?: string
  copyright?: string
}
```

### Markdown配置

#### `markdown.lineNumbers`
- **类型**: `boolean`
- **默认值**: `false`

是否在代码块中显示行号。

#### `markdown.theme`
- **类型**: `string | { light: string, dark: string }`
- **默认值**: `'github-dark'`

代码高亮主题。

```typescript
export default {
  markdown: {
    theme: {
      light: 'github-light',
      dark: 'github-dark'
    }
  }
}
```

## 运行时API

### `useData()`

获取页面数据的组合式API。

```typescript
import { useData } from 'vitepress'

export default {
  setup() {
    const { theme, page, frontmatter } = useData()
    
    return {
      theme,
      page,
      frontmatter
    }
  }
}
```

返回值：
- `theme`: 主题配置
- `page`: 当前页面信息
- `frontmatter`: 当前页面的frontmatter
- `site`: 站点配置
- `lang`: 当前语言
- `title`: 页面标题
- `description`: 页面描述
- `isDark`: 是否为深色模式

### `useRouter()`

获取路由器实例。

```typescript
import { useRouter } from 'vitepress'

export default {
  setup() {
    const router = useRouter()
    
    const goToPage = () => {
      router.go('/about')
    }
    
    return { goToPage }
  }
}
```

### `useRoute()`

获取当前路由信息。

```typescript
import { useRoute } from 'vitepress'

export default {
  setup() {
    const route = useRoute()
    
    console.log(route.path) // 当前路径
    console.log(route.data) // 页面数据
    
    return {}
  }
}
```

## 主题API

### 自定义主题

创建自定义主题：

```typescript
// .vitepress/theme/index.ts
import { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import MyLayout from './MyLayout.vue'

export default {
  ...DefaultTheme,
  Layout: MyLayout,
  enhanceApp({ app, router, siteData }) {
    // 应用级别的增强
    app.component('MyComponent', MyComponent)
  }
} satisfies Theme
```

### 布局插槽

默认主题提供的布局插槽：

```vue
<template>
  <Layout>
    <template #nav-bar-title-before>
      <!-- 导航栏标题前 -->
    </template>
    
    <template #nav-bar-title-after>
      <!-- 导航栏标题后 -->
    </template>
    
    <template #nav-bar-content-before>
      <!-- 导航栏内容前 -->
    </template>
    
    <template #nav-bar-content-after>
      <!-- 导航栏内容后 -->
    </template>
    
    <template #sidebar-nav-before>
      <!-- 侧边栏导航前 -->
    </template>
    
    <template #sidebar-nav-after>
      <!-- 侧边栏导航后 -->
    </template>
    
    <template #page-top>
      <!-- 页面顶部 -->
    </template>
    
    <template #page-bottom>
      <!-- 页面底部 -->
    </template>
    
    <template #home-hero-before>
      <!-- 首页hero前 -->
    </template>
    
    <template #home-hero-after>
      <!-- 首页hero后 -->
    </template>
    
    <template #home-features-before>
      <!-- 首页特性前 -->
    </template>
    
    <template #home-features-after>
      <!-- 首页特性后 -->
    </template>
    
    <template #doc-footer-before>
      <!-- 文档页脚前 -->
    </template>
    
    <template #doc-after>
      <!-- 文档内容后 -->
    </template>
  </Layout>
</template>
```

## 构建钩子

### `buildEnd`

构建结束时的钩子。

```typescript
export default {
  buildEnd(siteConfig) {
    // 构建完成后执行
    console.log('构建完成')
  }
}
```

### `transformHead`

转换HTML头部的钩子。

```typescript
export default {
  transformHead(context) {
    const head: HeadConfig[] = []
    
    if (context.pageData.frontmatter.customMeta) {
      head.push(['meta', { name: 'custom', content: 'value' }])
    }
    
    return head
  }
}
```

### `transformHtml`

转换HTML内容的钩子。

```typescript
export default {
  transformHtml(code, id, context) {
    // 转换HTML内容
    return code.replace(/{{CUSTOM_TAG}}/g, 'Custom Content')
  }
}
```

## 插件API

### Markdown插件

扩展Markdown解析器：

```typescript
export default {
  markdown: {
    config(md) {
      // 添加markdown-it插件
      md.use(require('markdown-it-footnote'))
      
      // 自定义渲染规则
      md.renderer.rules.table_open = () => '<div class="table-container"><table>'
      md.renderer.rules.table_close = () => '</table></div>'
    }
  }
}
```

### Vite插件

使用Vite插件：

```typescript
export default {
  vite: {
    plugins: [
      // 添加Vite插件
      {
        name: 'custom-plugin',
        configResolved(config) {
          // 插件逻辑
        }
      }
    ]
  }
}
```

## 类型定义

### 配置类型

```typescript
interface UserConfig<ThemeConfig = any> {
  extends?: RawConfigExports
  base?: string
  lang?: string
  title?: string
  titleTemplate?: string | boolean
  description?: string
  head?: HeadConfig[]
  themeConfig?: ThemeConfig
  locales?: LocaleConfig
  markdown?: MarkdownOption
  vite?: ViteConfig
  vue?: VueConfig
  shouldPreload?: (link: string, page: string) => boolean
}
```

### 页面数据类型

```typescript
interface PageData {
  title: string
  description: string
  frontmatter: Record<string, any>
  headers: Header[]
  relativePath: string
  lastUpdated?: number
}

interface Header {
  level: number
  title: string
  slug: string
}
```

## 实用工具

### `withBase()`

为URL添加base路径：

```typescript
import { withBase } from 'vitepress'

const url = withBase('/images/logo.png')
// 如果base为'/my-site/'，则返回'/my-site/images/logo.png'
```

### `normalizeLink()`

标准化链接：

```typescript
import { normalizeLink } from 'vitepress'

const link = normalizeLink('/guide/getting-started.html')
// 返回标准化后的链接
```

## 最佳实践

### 1. 类型安全

使用TypeScript获得更好的开发体验：

```typescript
import { defineConfig } from 'vitepress'

export default defineConfig({
  // TypeScript会提供类型检查和自动补全
  title: 'My Site',
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' }
    ]
  }
})
```

### 2. 配置分离

将大型配置分离到多个文件：

```typescript
// config/nav.ts
export const nav = [
  { text: '首页', link: '/' },
  { text: '指南', link: '/guide/' }
]

// config/sidebar.ts
export const sidebar = {
  '/guide/': [
    { text: '快速开始', link: '/guide/getting-started' }
  ]
}

// .vitepress/config.ts
import { nav } from './config/nav'
import { sidebar } from './config/sidebar'

export default defineConfig({
  themeConfig: {
    nav,
    sidebar
  }
})
```

### 3. 环境配置

根据环境使用不同配置：

```typescript
export default defineConfig({
  title: process.env.NODE_ENV === 'production' 
    ? 'My Production Site' 
    : 'My Dev Site',
  base: process.env.NODE_ENV === 'production' 
    ? '/my-site/' 
    : '/'
})
```

这个API参考涵盖了VitePress的主要API和配置选项，可以帮助你更好地定制和扩展你的VitePress网站。
