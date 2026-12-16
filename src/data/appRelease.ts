/**
 * Talkghost 安装包与更新日志。
 * 当前同步来源：GitHub Release v3.4.9 与 update/version.json。
 * 发布新版本后更新本文件，或后续改为构建时自动读取 GitHub Releases。
 */
export const appRelease = {
  name: 'Talkghost',
  fullName: '中国灵异网 · Talkghost',
  platform: 'Android APK',
  version: '3.4.9',
  versionCode: 30409,
  releasedAt: '2026-12-16',
  sizeLabel: '约 131 MB',
  apkUrl:
    'https://github.com/willowgslf-lgtm/talkghost/releases/latest/download/app-release.apk',
  fallbackUrl:
    'https://willow-1540374946.cos.ap-nanjing.myqcloud.com/talkghost/update/app-3.4.8.bin',
  fallbackLabel: '备用线路（COS，v3.4.8）',
  releaseUrl:
    'https://github.com/willowgslf-lgtm/talkghost/releases/tag/v3.4.9',
  releasesUrl: 'https://github.com/willowgslf-lgtm/talkghost/releases',
  repoUrl: 'https://github.com/willowgslf-lgtm/talkghost',
  latestNotes: [
    '3.4.9：评论与友情链接支持点赞（拓展包内开启）。',
    '3.4.8：更新改回单线程直连 GitHub（镜像加速），失败自动切 COS 兜底；修复多线程卡顿。',
  ],
  history: [
    {
      version: '3.4.9',
      date: '2026-12-16',
      notes: ['评论与友情链接支持点赞（拓展包内开启）。'],
    },
    {
      version: '3.4.8',
      date: '2026-12-16',
      notes: ['更新改回单线程直连 GitHub（镜像加速），失败自动切 COS 兜底；修复多线程卡顿。'],
    },
    {
      version: '3.4.7',
      date: '2026-12-16',
      notes: ['消息点评论自动定位高亮，新增按设备灰度发布能力。'],
    },
    {
      version: '3.4.6',
      date: '2026-12-16',
      notes: ['修复后台下载卡在“下载中”的问题，增加云端应急下载开关。'],
    },
    {
      version: '3.4.5',
      date: '2026-12-15',
      notes: ['拓展包新增任务中心、文档中心、问答频道、友情链接（检查更新处开启），全部适配 UI。'],
    },
    {
      version: '3.4.4',
      date: '2026-12-15',
      notes: ['更新改为多线程分块下载（自动测速、更慢时自动退回单线程），修复站点公告排版错乱。'],
    },
    {
      version: '3.4.3',
      date: '2026-12-15',
      notes: ['优化更新下载线路，移除实测偏慢或失效的镜像，下载更快更稳。'],
    },
    {
      version: '3.4.2',
      date: '2026-12-15',
      notes: ['修复站点公告长文排版错乱（保留段落换行），移除“我的”页积分明细列表行。'],
    },
    {
      version: '3.4.1',
      date: '2026-12-15',
      notes: ['修复后台下载进度条一直停在 0% 不更新的问题，改为显示已下载大小并实时刷新。'],
    },
    {
      version: '3.4.0',
      date: '2026-12-15',
      notes: [
        '新增可选拓展功能包（检查更新处自主开启），含鬼市频道、站点收藏同步、积分明细榜、公告关于、关注粉丝与全站搜索升级；默认关闭不影响简约版。',
      ],
    },
  ],
} as const;
