/**
 * 站点全局配置：改这一个文件即可完成博客基础信息与第三方服务配置。
 */
export const siteConfig = {
  /** 博客名称（显示在顶部、浏览器标题、RSS 中） */
  title: 'willowLX的博客',
  /** 一句话简介（首页副标题、SEO 描述） */
  description: '记录技术、生活与思考。',
  /** 作者名（文章页版权、页脚） */
  author: 'willowLX',
  /** 建站年份（页脚版权起始年份） */
  since: 2026,

  /** GitHub 仓库（用于“写文章 / 编辑本文 / 投稿”跳转） */
  repo: 'willowgslf-lgtm/my-blog',
  branch: 'main',

  /**
   * Giscus 评论（基于 GitHub Discussions）。
   * 配置步骤见 README.md「开启评论」。
   * 四项留空时文章页不显示评论区，不会加载任何外部脚本。
   */
  giscus: {
    repo: '', // 例如 "your-name/your-blog"
    repoId: '',
    category: 'Announcements',
    categoryId: '',
    mapping: 'pathname',
    lang: 'zh-CN',
  },

  /**
   * 访问统计（可选）。
   * 目前支持 Umami：填写 umamiSrc 与 umamiWebsiteId 后自动注入脚本；
   * 都留空则不加载任何统计代码。
   */
  analytics: {
    umamiSrc: '', // 例如 "https://umami.example.com/script.js"
    umamiWebsiteId: '',
  },
} as const;

export type SiteConfig = typeof siteConfig;
