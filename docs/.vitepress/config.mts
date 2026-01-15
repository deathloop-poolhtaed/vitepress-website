// docs/.vitepress/config.mts
import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '胡纪康的个人网站',
  description: '使用VitePress搭建的个人网站',
  lang: 'zh-CN',
  
  // 网站头部配置
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0' }],
    ['meta', { name: 'keywords', content: 'VitePress, 个人网站, 前端开发, 胡纪康' }],
    ['meta', { name: 'author', content: '胡纪康' }]
  ],

  // 主题配置
  themeConfig: {
    // 网站标题
    siteTitle: '胡纪康的个人网站',
    
    // 导航栏配置
    nav: [
      { text: '首页', link: '/' },
      { text: '关于我', link: '/about' },
      { 
        text: '博客', 
        items: [
          { text: '最新文章', link: '/blog/' },
          { text: '技术分享', link: '/blog/tech/' },
          { text: '学习笔记', link: '/blog/notes/' }
        ]
      },
      { 
        text: '文档', 
        items: [
          { text: '快速开始', link: '/docs/guide/getting-started' },
          { text: 'API参考', link: '/docs/reference/api' }
        ]
      },
      { text: '项目展示', link: '/projects' }
    ],

    // 侧边栏配置
    sidebar: {
      '/blog/': [
        {
          text: '博客文章',
          items: [
            { text: '我的第一篇博客', link: '/blog/first-post' },
            { text: 'VitePress使用心得', link: '/blog/vitepress-experience' },
            { text: '前端开发学习路径', link: '/blog/frontend-learning-path' }
          ]
        },
        {
          text: '技术分享',
          items: [
            { text: 'HTML5新特性', link: '/blog/tech/html5-features' },
            { text: 'CSS Grid布局', link: '/blog/tech/css-grid' },
            { text: 'JavaScript ES6+', link: '/blog/tech/javascript-es6' }
          ]
        }
      ],
      '/docs/': [
        {
          text: '指南',
          items: [
            { text: '快速开始', link: '/docs/guide/getting-started' },
            { text: '配置说明', link: '/docs/guide/configuration' },
            { text: '部署指南', link: '/docs/guide/deployment' }
          ]
        },
        {
          text: '参考',
          items: [
            { text: 'API参考', link: '/docs/reference/api' },
            { text: '主题配置', link: '/docs/reference/theme-config' },
            { text: '插件开发', link: '/docs/reference/plugin-dev' }
          ]
        }
      ]
    },

    // 社交链接
    socialLinks: [
      { icon: 'github', link: 'https://github.com/hujikang' },
      { 
        icon: {
          svg: '<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Gitee</title><path d="M11.984 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.016 0zm6.09 5.333c.328 0 .593.266.592.593v1.482a.594.594 0 0 1-.593.592H9.777c-.982 0-1.778.796-1.778 1.778v5.63c0 .327.266.592.593.592h5.63c.982 0 1.778-.796 1.778-1.778v-.296a.593.593 0 0 0-.592-.593h-4.15a.592.592 0 0 1-.592-.592v-1.482a.593.593 0 0 1 .593-.592h6.815c.327 0 .593.265.593.592v3.408a4 4 0 0 1-4 4H5.926a.593.593 0 0 1-.593-.593V9.778a4.444 4.444 0 0 1 4.445-4.444h8.296Z"/></svg>'
        }, 
        link: 'https://gitee.com/hujikang' 
      }
    ],

    // 页脚配置
    footer: {
      message: '基于 VitePress 构建',
      copyright: 'Copyright © 2026 胡纪康'
    },

    // 搜索配置
    search: {
      provider: 'local'
    },

    // 编辑链接
    editLink: {
      pattern: 'https://github.com/hujikang/my-vitepress-site/edit/main/docs/:path',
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

    // 文档页脚导航
    docFooter: {
      prev: '上一页',
      next: '下一页'
    },

    // 大纲配置
    outline: {
      label: '页面导航'
    },

    // 返回顶部
    returnToTopLabel: '回到顶部',

    // 侧边栏菜单标签
    sidebarMenuLabel: '菜单',

    // 深色模式切换标签
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式'
  },

  // Markdown配置
  markdown: {
    theme: 'material-theme-palenight',
    lineNumbers: true
  },

  // 构建配置
  base: '/',
  cleanUrls: true
})
