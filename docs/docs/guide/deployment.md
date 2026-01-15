---
title: 部署指南
description: VitePress网站的部署方法和最佳实践
---

# 部署指南

本指南将介绍如何将VitePress网站部署到各种平台。

## 构建网站

在部署之前，首先需要构建静态文件：

```bash
npm run docs:build
```

构建完成后，静态文件将生成在 `docs/.vitepress/dist` 目录中。

## GitHub Pages 部署

### 方法一：GitHub Actions 自动部署

1. 在项目根目录创建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy VitePress site to Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 18
          cache: npm
      - name: Setup Pages
        uses: actions/configure-pages@v4
      - name: Install dependencies
        run: npm ci
      - name: Build with VitePress
        run: npm run docs:build
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: docs/.vitepress/dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    needs: build
    runs-on: ubuntu-latest
    name: Deploy
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

2. 在GitHub仓库设置中启用Pages，选择"GitHub Actions"作为源。

### 方法二：手动部署

```bash
# 安装gh-pages
npm install -D gh-pages

# 在package.json中添加部署脚本
"deploy": "gh-pages -d docs/.vitepress/dist"

# 部署
npm run deploy
```

## Netlify 部署

### 通过Git连接

1. 在Netlify中连接你的GitHub仓库
2. 设置构建命令：`npm run docs:build`
3. 设置发布目录：`docs/.vitepress/dist`
4. 点击部署

### 手动上传

```bash
# 构建网站
npm run docs:build

# 将 docs/.vitepress/dist 目录上传到Netlify
```

## Vercel 部署

### 通过Git连接

1. 在Vercel中导入你的GitHub仓库
2. 框架预设选择"Other"
3. 构建命令：`npm run docs:build`
4. 输出目录：`docs/.vitepress/dist`
5. 点击部署

### 使用Vercel CLI

```bash
# 安装Vercel CLI
npm i -g vercel

# 在项目根目录运行
vercel

# 按照提示完成配置
```

## 阿里云OSS + CDN 部署

### 1. 准备工作

- 开通阿里云OSS服务
- 创建存储桶（Bucket）
- 配置静态网站托管

### 2. 上传文件

```bash
# 安装阿里云CLI工具
npm install -g @alicloud/cli

# 配置访问密钥
aliyun configure

# 上传文件到OSS
aliyun oss cp docs/.vitepress/dist oss://your-bucket-name/ --recursive
```

### 3. 配置CDN（可选）

- 在阿里云CDN控制台添加域名
- 配置源站为OSS存储桶
- 设置缓存规则

## 腾讯云COS + CDN 部署

### 1. 上传到COS

```bash
# 安装COSCMD工具
pip install coscmd

# 配置
coscmd config -a your-secret-id -s your-secret-key -b your-bucket -r your-region

# 上传文件
coscmd upload -r docs/.vitepress/dist/ /
```

### 2. 配置静态网站

在COS控制台中启用静态网站功能，设置索引文档为 `index.html`。

## 服务器部署

### Nginx 配置

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/your-site;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # 缓存静态资源
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Gzip压缩
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;
}
```

### Apache 配置

创建 `.htaccess` 文件：

```apache
RewriteEngine On
RewriteBase /

# Handle client-side routing
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]

# Cache static assets
<FilesMatch "\.(css|js|png|jpg|jpeg|gif|ico|svg)$">
    ExpiresActive On
    ExpiresDefault "access plus 1 year"
</FilesMatch>

# Enable Gzip compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/xml
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE application/xml
    AddOutputFilterByType DEFLATE application/xhtml+xml
    AddOutputFilterByType DEFLATE application/rss+xml
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE application/x-javascript
</IfModule>
```

## 自定义域名

### 配置DNS

将你的域名指向部署平台：

- **GitHub Pages**: 创建CNAME记录指向 `username.github.io`
- **Netlify**: 创建CNAME记录指向 `your-site.netlify.app`
- **Vercel**: 创建CNAME记录指向 `your-site.vercel.app`

### VitePress配置

如果使用子路径部署，需要在 `config.mts` 中设置 `base`：

```ts
export default defineConfig({
  base: '/your-repo-name/',
  // 其他配置...
})
```

## 部署优化

### 1. 构建优化

```ts
// config.mts
export default defineConfig({
  // 启用构建优化
  vite: {
    build: {
      minify: 'terser',
      rollupOptions: {
        output: {
          manualChunks: {
            vue: ['vue'],
            vitepress: ['vitepress']
          }
        }
      }
    }
  }
})
```

### 2. 图片优化

- 使用WebP格式
- 压缩图片大小
- 使用CDN加速

### 3. 缓存策略

- 静态资源设置长期缓存
- HTML文件设置短期缓存
- 使用版本号或哈希值

## 常见问题

### 1. 路由问题

确保服务器配置了正确的回退规则，将所有请求重定向到 `index.html`。

### 2. 资源路径问题

检查 `base` 配置是否正确，确保资源路径与部署路径匹配。

### 3. 构建失败

- 检查Node.js版本兼容性
- 确保所有依赖都已安装
- 检查构建日志中的错误信息

## 总结

选择合适的部署方式取决于你的需求：

- **GitHub Pages**: 免费，适合开源项目
- **Netlify/Vercel**: 功能丰富，部署简单
- **云服务商**: 稳定可靠，适合商业项目
- **自建服务器**: 完全控制，适合企业应用

无论选择哪种方式，都要注意性能优化和安全配置。

---

*更多部署相关内容，请参考各平台的官方文档。*
