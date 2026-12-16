# willowLX的博客（Astro + GitHub Pages）

[![Deploy Blog to GitHub Pages](https://github.com/willowgslf-lgtm/my-blog/actions/workflows/deploy.yml/badge.svg)](https://github.com/willowgslf-lgtm/my-blog/actions/workflows/deploy.yml)

一个轻量、无后端的静态博客：Markdown 写作、标签/分类、全文搜索、RSS、Giscus 评论、可选访问统计，推送到 `main` 分支后由 GitHub Actions 自动发布到 GitHub Pages。

## 《末栏》连载

- [连载目录](https://willowgslf-lgtm.github.io/my-blog/posts/molan-serial-index/)
- [前传卷（重编版）](https://willowgslf-lgtm.github.io/my-blog/posts/story-prequel-rewrite/)
- [欧洲线·第一天：第一例](https://willowgslf-lgtm.github.io/my-blog/posts/story-europe-day-01/)
- [中国卷·第四篇：地火](https://willowgslf-lgtm.github.io/my-blog/posts/story-china-04-dihuo/)
- [末栏档案站](https://willowgslf-lgtm.github.io/molan-arg-archive/)

## 本地运行

需要 Node.js 20+。

```bash
npm install
npm run dev       # 启动开发服务器
npm run build     # 构建产物到 dist/，并生成 Pagefind 搜索索引
npm run preview   # 预览构建产物（搜索功能需用 preview 验证）
```

## 写文章

在 `src/content/posts/` 下新建 `.md` 文件：

```markdown
---
title: 文章标题
description: 一句话摘要
pubDate: 2026-12-16
category: 教程
tags: [标签一, 标签二]
draft: false
---

正文。
```

- `draft: true` 的文章不会出现在列表、标签、RSS 中。
- 文件名即文章 URL：`my-post.md` → `/posts/my-post/`。

## 站点配置

所有基础信息与第三方集成集中在 [`src/site.config.ts`](src/site.config.ts)：

- `title` / `description` / `author`：博客名称、简介、作者；
- `giscus`：评论配置，留空则关闭评论；
- `analytics`：Umami 访问统计，留空则不加载。

## 部署到 GitHub Pages

1. 将本项目推送到 GitHub 仓库的 `main` 分支；
2. 仓库 **Settings → Pages → Source** 选择 **GitHub Actions**；
3. 等待 **Actions** 中 `Deploy Blog to GitHub Pages` 完成；
4. 使用 Pages 给出的地址访问。

子路径（项目页 `用户名.github.io/仓库名/`）会由工作流自动适配，无需手动设置 `base`。

### 自定义域名

在 `public/CNAME` 中写入域名，并按 GitHub Pages 文档配置 DNS。

## 开启 Giscus 评论

1. 仓库设为公开，并在 **Settings → General → Features** 启用 **Discussions**；
2. 安装 [Giscus App](https://github.com/apps/giscus) 并授权该仓库；
3. 在 [giscus.app](https://giscus.app/) 获取 `repoId` 与 `categoryId`；
4. 填入 `src/site.config.ts` 的 `giscus` 后推送。

## 目录结构

```
.github/workflows/deploy.yml   GitHub Pages 自动部署
public/                        静态资源（favicon、CNAME 等）
src/
  components/                  页头、文章卡片、评论等组件
  content/posts/               Markdown 文章
  layouts/                     页面布局
  pages/                       路由：首页/文章/标签/分类/搜索/RSS
  site.config.ts               站点与第三方服务配置
  styles/global.css            全部样式（含深色模式）
  utils/url.ts                 base 路径与日期工具
```

## 常用修改

- **改配色**：编辑 `src/styles/global.css` 顶部的 CSS 变量（含 `[data-theme='dark']` 深色变量）。
- **改导航**：编辑 `src/components/Header.astro` 中的 `navItems`。
- **换代码高亮主题**：编辑 `astro.config.mjs` 中的 `markdown.shikiConfig.theme`。
