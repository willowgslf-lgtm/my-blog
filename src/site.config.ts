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

  /** GitHub 仓库（用于写作后台、编辑本文、投稿跳转） */
  repo: 'willowgslf-lgtm/my-blog',
  branch: 'main',

  /**
   * Giscus 评论（基于 GitHub Discussions）。
   * 配置步骤见 README.md「开启评论」。
   * repoId/categoryId 为空时不加载评论脚本。
   */
  giscus: {
    repo: 'willowgslf-lgtm/my-blog',
    repoId: 'R_kgDOWVK5ZQ',
    category: 'Announcements',
    categoryId: 'DIC_kwDOWVK5Zc4DNl4I',
    mapping: 'pathname',
    lang: 'zh-CN',
  },

  /**
   * 访问统计（可选）。
   * 目前支持 Umami：填写 umamiSrc 与 umamiWebsiteId 后自动注入脚本；
   * 都留空则不加载任何统计代码。
   */
  analytics: {
    umamiSrc: '',
    umamiWebsiteId: '',
  },
} as const;

export type SiteConfig = typeof siteConfig;
