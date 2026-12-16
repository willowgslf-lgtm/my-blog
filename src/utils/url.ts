import { siteConfig } from '../site.config';

/**
 * 拼接带 GitHub Pages 子路径 base 的站内链接。
 * BASE_URL 可能是 "/" 或 "/my-blog"，统一补齐尾斜杠。
 */
export function url(path = ''): string {
  const rawBase = import.meta.env.BASE_URL || '/';
  const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
  let clean = path;
  while (clean.startsWith('/')) clean = clean.slice(1);
  return `${base}${clean}`;
}

/** GitHub 仓库主页地址。 */
export function githubRepoUrl(): string {
  return `https://github.com/${siteConfig.repo}`;
}

/**
 * 生成“在 GitHub 上新建文章”的链接，并通过 filename/value 查询参数
 * 预填文件名与 Frontmatter 模板。博主本人可直接提交到 main；
 * 未授权访客会被 GitHub 引导 Fork 后发起 Pull Request（即投稿）。
 */
export function newPostUrl(): string {
  const today = new Date().toLocaleDateString('en-CA', {
    timeZone: 'Asia/Shanghai',
  }); // YYYY-MM-DD
  const template = [
    '---',
    'title: "文章标题"',
    'description: "一句话摘要，会显示在列表和搜索结果中"',
    `pubDate: ${today}`,
    'category: "随笔"',
    'tags: ["标签一", "标签二"]',
    'draft: false',
    '---',
    '',
    '从这里开始写正文，支持 **Markdown** 语法……',
    '',
  ].join('\n');

  const params = new URLSearchParams({
    filename: 'my-new-post.md',
    value: template,
  });
  return `https://github.com/${siteConfig.repo}/new/${siteConfig.branch}/src/content/posts?${params.toString()}`;
}

/** 跳到 GitHub 上某篇文章的编辑页。 */
export function editPostUrl(id: string): string {
  return `https://github.com/${siteConfig.repo}/edit/${siteConfig.branch}/src/content/posts/${id}.md`;
}

/** 估算阅读时长（分钟）：中文约 400 字/分钟，英文约 200 词/分钟。 */
export function readingTime(body?: string): number {
  if (!body) return 1;
  let cjk = 0;
  for (const ch of body) {
    const code = ch.codePointAt(0) ?? 0;
    if (code >= 0x4e00 && code <= 0x9fff) cjk += 1;
  }
  const words = (body.match(/[A-Za-z0-9]+/g) || []).length;
  return Math.max(1, Math.round(cjk / 400 + words / 200));
}

/** 格式化为中文日期，固定东八区避免构建时区导致日期偏移。 */
export function formatDate(date: Date): string {
  return date.toLocaleDateString('zh-CN', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
