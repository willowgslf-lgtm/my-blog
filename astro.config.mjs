// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 站点地址与子路径由部署环境注入：
// - GitHub Actions 会根据仓库名自动设置 SITE_URL / BASE_PATH
// - 本地默认 http://localhost:4321 ，base 为 /
const site = process.env.SITE_URL || 'http://localhost:4321';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
});
