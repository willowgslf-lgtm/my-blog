/**
 * Talkghost 安装包与更新日志。
 * 构建时读取 GitHub Releases；接口失败时使用下面的静态快照，避免博客无法构建。
 */

const GITHUB_OWNER = 'willowgslf-lgtm';
const GITHUB_REPO = 'talkghost';
const REPO_API = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}`;
const REPO_WEB = `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}`;

export interface ReleaseEntry {
  version: string;
  versionCode?: number;
  date: string;
  releaseUrl: string;
  prerelease: boolean;
  notes: string[];
}

export interface AppReleaseData {
  name: string;
  fullName: string;
  platform: string;
  version: string;
  versionCode?: number;
  releasedAt: string;
  sizeLabel: string;
  apkUrl: string;
  fallbackUrl: string;
  fallbackLabel: string;
  releaseUrl: string;
  releasesUrl: string;
  repoUrl: string;
  latestNotes: string[];
  history: ReleaseEntry[];
  source: 'github' | 'fallback';
}

const fallbackHistory: ReleaseEntry[] = [
  {
    version: '3.4.9',
    versionCode: 30409,
    date: '2026-12-16',
    releaseUrl: `${REPO_WEB}/releases/tag/v3.4.9`,
    prerelease: false,
    notes: ['评论与友情链接支持点赞（拓展包内开启）。'],
  },
  {
    version: '3.4.8',
    versionCode: 30408,
    date: '2026-12-16',
    releaseUrl: `${REPO_WEB}/releases/tag/v3.4.8`,
    prerelease: false,
    notes: ['更新改回单线程直连 GitHub（镜像加速），失败自动切 COS 兜底；修复多线程卡顿。'],
  },
  {
    version: '3.4.7',
    versionCode: 30407,
    date: '2026-12-16',
    releaseUrl: `${REPO_WEB}/releases/tag/v3.4.7`,
    prerelease: false,
    notes: ['消息点评论自动定位高亮，新增按设备灰度发布能力。'],
  },
  {
    version: '3.4.6',
    versionCode: 30406,
    date: '2026-12-16',
    releaseUrl: `${REPO_WEB}/releases/tag/v3.4.6`,
    prerelease: false,
    notes: ['修复后台下载卡在“下载中”的问题，增加云端应急下载开关。'],
  },
  {
    version: '3.4.5',
    versionCode: 30405,
    date: '2026-12-15',
    releaseUrl: `${REPO_WEB}/releases/tag/v3.4.5`,
    prerelease: false,
    notes: ['拓展包新增任务中心、文档中心、问答频道、友情链接（检查更新处开启），全部适配 UI。'],
  },
  {
    version: '3.4.4',
    versionCode: 30404,
    date: '2026-12-15',
    releaseUrl: `${REPO_WEB}/releases/tag/v3.4.4`,
    prerelease: false,
    notes: ['更新改为多线程分块下载（自动测速、更慢时自动退回单线程），修复站点公告排版错乱。'],
  },
  {
    version: '3.4.3',
    versionCode: 30403,
    date: '2026-12-15',
    releaseUrl: `${REPO_WEB}/releases/tag/v3.4.3`,
    prerelease: false,
    notes: ['优化更新下载线路，移除实测偏慢或失效的镜像，下载更快更稳。'],
  },
  {
    version: '3.4.2',
    versionCode: 30402,
    date: '2026-12-15',
    releaseUrl: `${REPO_WEB}/releases/tag/v3.4.2`,
    prerelease: false,
    notes: ['修复站点公告长文排版错乱（保留段落换行），移除“我的”页积分明细列表行。'],
  },
  {
    version: '3.4.1',
    versionCode: 30401,
    date: '2026-12-15',
    releaseUrl: `${REPO_WEB}/releases/tag/v3.4.1`,
    prerelease: false,
    notes: ['修复后台下载进度条一直停在 0% 不更新的问题，改为显示已下载大小并实时刷新。'],
  },
  {
    version: '3.4.0',
    versionCode: 30400,
    date: '2026-12-15',
    releaseUrl: `${REPO_WEB}/releases/tag/v3.4.0`,
    prerelease: false,
    notes: [
      '新增可选拓展功能包（检查更新处自主开启），含鬼市频道、站点收藏同步、积分明细榜、公告关于、关注粉丝与全站搜索升级；默认关闭不影响简约版。',
    ],
  },
];

function fallbackData(): AppReleaseData {
  const latest = fallbackHistory[0];
  return {
    name: 'Talkghost',
    fullName: '中国灵异网 · Talkghost',
    platform: 'Android APK',
    version: latest.version,
    versionCode: latest.versionCode,
    releasedAt: latest.date,
    sizeLabel: '约 131 MB',
    apkUrl: `${REPO_WEB}/releases/latest/download/app-release.apk`,
    fallbackUrl:
      'https://willow-1540374946.cos.ap-nanjing.myqcloud.com/talkghost/update/app-3.4.8.bin',
    fallbackLabel: '备用线路（COS，v3.4.8）',
    releaseUrl: latest.releaseUrl,
    releasesUrl: `${REPO_WEB}/releases`,
    repoUrl: REPO_WEB,
    latestNotes: latest.notes,
    history: fallbackHistory,
    source: 'fallback',
  };
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function cleanMarkdownLine(line: string): string {
  return line
    .replace(/^#{1,6}\s*/, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .trim();
}

function isBoilerplate(line: string): boolean {
  return (
    /^(version|type)\s*[:：]/i.test(line) ||
    /^in-app update source\s*[:：]/i.test(line) ||
    /^https?:\/\/\S+$/i.test(line) ||
    /^更新说明\s*[:：]?$/.test(line) ||
    /^release notes\s*[:：]\s*new version published\.?$/i.test(line)
  );
}

/**
 * Release 正文经常是“当前版本 + 多个历史版本”的累积清单。
 * 每个版本只提取以自己版本号开头的条目，避免博客里重复展示全部旧日志。
 */
export function extractReleaseNotes(body: string | null | undefined, version: string): string[] {
  if (!body) return [];

  const escapedVersion = escapeRegExp(version);
  const ownVersionPattern = new RegExp(
    `^v?${escapedVersion}(?:\\s*[：:])\\s*(.+)$`,
    'i',
  );
  const anyVersionPattern = /^v?\d+\.\d+\.\d+(?:\.\d+)?(?:\s*[：:])/i;

  const ownNotes: string[] = [];
  const freeNotes: string[] = [];
  let hasVersionedList = false;

  for (const rawLine of body.replace(/\r/g, '').split('\n')) {
    let line = rawLine.trim();
    if (!line || isBoilerplate(line)) continue;

    const bulletMatch = line.match(/^[-*+]\s+(.+)$/);
    const content = cleanMarkdownLine(bulletMatch?.[1] ?? line);
    if (!content || isBoilerplate(content)) continue;

    const ownMatch = content.match(ownVersionPattern);
    if (ownMatch?.[1]) {
      ownNotes.push(cleanMarkdownLine(ownMatch[1]));
      continue;
    }

    if (anyVersionPattern.test(content)) {
      hasVersionedList = true;
      continue;
    }

    if (bulletMatch) {
      freeNotes.push(content);
    }
  }

  const notes = ownNotes.length > 0 ? ownNotes : hasVersionedList ? [] : freeNotes;
  return [...new Set(notes.map((note) => note.trim()).filter(Boolean))];
}

function formatDate(value: string): string {
  return value ? value.slice(0, 10) : '';
}

function formatAssetSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '约 131 MB';
  return `约 ${Math.round(bytes / 1024 / 1024)} MB`;
}

interface GitHubAsset {
  name?: string;
  size?: number;
}

interface GitHubRelease {
  tag_name?: string;
  body?: string | null;
  html_url?: string;
  published_at?: string;
  prerelease?: boolean;
  draft?: boolean;
  assets?: GitHubAsset[];
}

async function fetchAllReleases(): Promise<GitHubRelease[]> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'willow-blog-build',
    'X-GitHub-Api-Version': '2022-11-28',
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const releases: GitHubRelease[] = [];
  for (let page = 1; page <= 5; page += 1) {
    const url = `${REPO_API}/releases?per_page=100&page=${page}`;
    const response = await fetch(url, { headers });
    if (!response.ok) {
      throw new Error(`GitHub Releases API ${response.status}`);
    }

    const batch = (await response.json()) as GitHubRelease[];
    if (!Array.isArray(batch)) throw new Error('GitHub Releases API 返回格式异常');
    releases.push(...batch);
    if (batch.length < 100) break;
  }

  return releases
    .filter((release) => !release.draft && release.tag_name)
    .sort((a, b) => {
      const left = Date.parse(a.published_at ?? '') || 0;
      const right = Date.parse(b.published_at ?? '') || 0;
      return right - left;
    });
}

async function fetchReleaseData(): Promise<AppReleaseData> {
  const releases = await fetchAllReleases();
  if (releases.length === 0) throw new Error('没有已发布的 Release');

  const latestStable = releases.find((release) => !release.prerelease) ?? releases[0];
  const latestVersion = (latestStable.tag_name ?? '').replace(/^v/, '');
  const apkAsset = latestStable.assets?.find((asset) => /\.apk$/i.test(asset.name ?? ''));

  const history: ReleaseEntry[] = releases.map((release) => {
    const version = (release.tag_name ?? '').replace(/^v/, '');
    const codeMatch = release.body?.match(/versionCode\s+(\d+)/i);
    return {
      version,
      versionCode: codeMatch ? Number(codeMatch[1]) : undefined,
      date: formatDate(release.published_at ?? ''),
      releaseUrl:
        release.html_url ?? `${REPO_WEB}/releases/tag/${encodeURIComponent(release.tag_name ?? '')}`,
      prerelease: Boolean(release.prerelease),
      notes: extractReleaseNotes(release.body, version),
    };
  });

  const latestHistory = history.find((item) => item.version === latestVersion) ?? history[0];

  return {
    name: 'Talkghost',
    fullName: '中国灵异网 · Talkghost',
    platform: 'Android APK',
    version: latestVersion,
    versionCode: latestHistory.versionCode,
    releasedAt: formatDate(latestStable.published_at ?? ''),
    sizeLabel: formatAssetSize(apkAsset?.size ?? 0),
    apkUrl: `${REPO_WEB}/releases/latest/download/app-release.apk`,
    fallbackUrl:
      'https://willow-1540374946.cos.ap-nanjing.myqcloud.com/talkghost/update/app-3.4.8.bin',
    fallbackLabel: '备用线路（COS，v3.4.8）',
    releaseUrl: latestHistory.releaseUrl,
    releasesUrl: `${REPO_WEB}/releases`,
    repoUrl: REPO_WEB,
    latestNotes:
      latestHistory.notes.length > 0
        ? latestHistory.notes
        : ['这个版本没有在 GitHub Release 中填写具体更新说明，可前往 Release 页面查看。'],
    history,
    source: 'github',
  };
}

let appRelease: AppReleaseData;
try {
  appRelease = await fetchReleaseData();
} catch (error) {
  console.warn('[appRelease] 使用本地更新日志快照：', error);
  appRelease = fallbackData();
}

export { appRelease };
