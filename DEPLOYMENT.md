# GitHub Pages 部署指南

## 前置条件
- ✅ Git 已安装 (版本: 2.52.0.windows.1)
- ✅ VitePress 项目已配置完成
- ✅ gh-pages 包已安装
- ✅ 本地 Git 仓库已初始化

## 部署步骤

### 1. 在GitHub上创建仓库
1. 访问 [GitHub](https://github.com)
2. 点击右上角的 "+" 按钮，选择 "New repository"
3. 仓库名称建议：`hujikang-vitepress-site` 或 `my-vitepress-website`
4. 设置为 Public（GitHub Pages 免费版需要公开仓库）
5. 不要勾选 "Add a README file"（我们已经有文件了）
6. 点击 "Create repository"

### 2. 连接本地仓库到GitHub
复制GitHub仓库的URL，然后在终端执行：

```bash
# 添加远程仓库（替换为你的GitHub用户名和仓库名）
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# 推送到GitHub
git branch -M main
git push -u origin main
```

### 3. 部署到GitHub Pages
```bash
# 运行部署命令
npm run deploy
```

这个命令会：
1. 构建VitePress网站 (`npm run docs:build`)
2. 将构建结果推送到 `gh-pages` 分支

### 4. 配置GitHub Pages
1. 在GitHub仓库页面，点击 "Settings" 标签
2. 在左侧菜单中找到 "Pages"
3. 在 "Source" 部分选择 "Deploy from a branch"
4. 选择 `gh-pages` 分支和 `/ (root)` 文件夹
5. 点击 "Save"

### 5. 访问网站
几分钟后，你的网站将在以下地址可用：
```
https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
```

## 后续更新
每次更新网站内容后，只需运行：
```bash
git add .
git commit -m "Update content"
git push origin main
npm run deploy
```

## 故障排除

### 如果部署失败
1. 确保GitHub仓库是公开的
2. 检查GitHub Pages设置是否正确
3. 确保 `gh-pages` 分支存在且有内容

### 如果网站显示404
1. 检查VitePress配置中的base路径
2. 确保所有链接都是相对路径
3. 等待几分钟让GitHub Pages更新

## 自定义域名（可选）
如果你有自己的域名：
1. 在仓库根目录创建 `CNAME` 文件
2. 文件内容为你的域名（如：`www.example.com`）
3. 在域名提供商处设置CNAME记录指向 `YOUR_USERNAME.github.io`
