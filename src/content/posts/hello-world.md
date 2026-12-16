---
title: 你好，世界：博客开张了
description: 这是博客的第一篇文章，介绍这个站点能做什么，以及如何开始写作。
pubDate: 2026-12-10
category: 随笔
tags: [博客, Astro]
---

欢迎来到我的新博客。

这个站点使用 [Astro](https://astro.build/) 构建，是一个纯静态网站：所有页面在发布前就已经生成完毕，访问速度快，也不需要维护服务器。源码托管在 GitHub，每次推送 `main` 分支都会自动构建并发布到 GitHub Pages。

## 这里可以做什么

- 在 `src/content/posts/` 下用 Markdown 写文章；
- 给文章设置**分类**和**标签**，站点会自动生成聚合页；
- 使用站内**全文搜索**快速找到内容；
- 通过 RSS 订阅更新；
- 开启 Giscus 后，读者可以用 GitHub 账号评论。

## 如何写一篇新文章

在 `src/content/posts/` 目录新建一个 `.md` 文件，例如 `my-post.md`，文件开头写上元信息：

```markdown
---
title: 文章标题
description: 一句话摘要，会显示在列表和搜索结果中
pubDate: 2026-12-16
category: 教程
tags: [标签一, 标签二]
---

正文从这里开始。
```

保存后提交并推送，GitHub Actions 会自动完成剩下的事情。

写博客是一件长期的事，希望这里能持续记录有价值的内容。
