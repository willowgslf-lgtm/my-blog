---
title: 部署与配置指南：GitHub Pages、评论和统计
description: 如何把博客发布到 GitHub Pages、绑定自定义域名、开启 Giscus 评论与访问统计。
pubDate: 2026-12-15
category: 教程
tags: [GitHub Pages, 部署, Giscus]
draft: true
hidden: true
---

本站的部署完全基于 GitHub，不需要任何自有服务器。

## 发布到 GitHub Pages

1. 将代码推送到仓库的 `main` 分支；
2. 打开仓库 **Settings → Pages**；
3. **Build and deployment → Source** 选择 **GitHub Actions**；
4. 等待 Actions 中的 `Deploy Blog to GitHub Pages` 工作流完成；
5. 在 Pages 设置页给出的地址访问博客。

工作流会自动判断仓库类型：

- 仓库名为 `用户名.github.io` 时，站点部署在根路径 `/`；
- 其他仓库（例如 `my-blog`）部署在 `/my-blog/` 子路径下，无需手动修改配置。

## 绑定自定义域名

在仓库 **Settings → Pages → Custom domain** 填入域名，并在域名服务商处添加解析记录：

- apex 域名（如 `example.com`）添加 `A` 记录，指向 GitHub Pages 的 IP；
- 子域名（如 `blog.example.com`）添加 `CNAME` 记录，指向 `用户名.github.io`。

同时在 `public/` 下新建 `CNAME` 文件，内容为你的域名。

## 开启 Giscus 评论

Giscus 利用 GitHub Discussions 存储评论，配置步骤：

1. 确保仓库为**公开仓库**，并在 **Settings → General → Features** 中勾选 **Discussions**；
2. 安装 [Giscus GitHub App](https://github.com/apps/giscus)，授权访问该仓库；
3. 打开 [giscus.app](https://giscus.app/)，按提示选择仓库，拿到 `repoId` 和 `categoryId`；
4. 编辑 `src/site.config.ts`，填入 `giscus` 的四项配置并推送。

配置为空时，评论区不会加载，也不会请求 giscus.app。

## 开启访问统计（可选）

在 `src/site.config.ts` 的 `analytics` 中填入 Umami 或兼容服务的脚本地址与网站 ID：

```ts
analytics: {
  umamiSrc: 'https://你的-umami/script.js',
  umamiWebsiteId: '网站 ID',
},
```

留空则不注入任何统计脚本。

## 本地开发

```bash
npm install
npm run dev      # 本地预览（搜索索引需构建后生成）
npm run build    # 构建到 dist/，并生成 Pagefind 搜索索引
npm run preview  # 预览构建产物，可验证搜索功能
```
