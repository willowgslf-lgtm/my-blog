/**
 * 将 Talkghost GitHub Releases 同步为博客文章。
 *
 * 首次运行会为所有 Release 生成 Markdown；之后只创建未记录过的新版本。
 * 已存在的文章不会被覆盖，因此博主在后台修改、隐藏或删除后不会被定时任务还原。
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = process.env.GITHUB_WORKSPACE || process.cwd();
const POSTS_DIR = process.env.APP_POSTS_DIR
  ? path.resolve(process.env.APP_POSTS_DIR)
  : path.join(ROOT, 'src/content/posts');
const MANIFEST_PATH = process.env.APP_MANIFEST_PATH
  ? path.resolve(process.env.APP_MANIFEST_PATH)
  : path.join(ROOT, '.github/app-release-posts.json');

const OWNER = 'willowgslf-lgtm';
const REPO = 'talkghost';
const API_ROOT = `https://api.github.com/repos/${OWNER}/${REPO}`;
const RELEASES_WEB = `https://github.com/${OWNER}/${REPO}/releases`;
const DEFAULT_SITE_ROOT = 'https://willowgslf-lgtm.github.io/my-blog/';

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function cleanMarkdownLine(line) {
  return line
    .replace(/^#{1,6}\s*/, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .trim();
}

function isBoilerplate(line) {
  return (
    /^(version|type)\s*[:：]/i.test(line) ||
    /^in-app update source\s*[:：]/i.test(line) ||
    /^https?:\/\/\S+$/i.test(line) ||
    /^更新说明\s*[:：]?$/.test(line) ||
    /^release notes\s*[:：]\s*new version published\.?$/i.test(line)
  );
}

/**
 * Release 正文通常累积了多个版本。只提取当前版本对应的条目，
 * 避免每篇历史文章都重复带上全部旧日志。
 */
export function extractReleaseNotes(body, version) {
  if (!body) return [];

  const escapedVersion = escapeRegExp(version);
  const ownVersionPattern = new RegExp(
    `^v?${escapedVersion}(?:\\s*[：:])\\s*(.+)$`,
    'i',
  );
  const anyVersionPattern = /^v?\d+\.\d+\.\d+(?:\.\d+)?(?:\s*[：:])/i;

  const ownNotes = [];
  const freeNotes = [];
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

function versionFromTag(tagName) {
  return String(tagName || '').replace(/^v/i, '');
}

function slugFromTag(tagName) {
  const normalized = String(tagName || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `app-release-${normalized}`;
}

function quoteFrontmatter(value) {
  return JSON.stringify(String(value ?? '').trim());
}

function formatDate(value) {
  if (!value) return new Date().toISOString().slice(0, 10);
  return String(value).slice(0, 10);
}

function siteRoot() {
  if (process.env.SITE_URL && process.env.BASE_PATH) {
    const base = process.env.BASE_PATH.startsWith('/')
      ? process.env.BASE_PATH
      : `/${process.env.BASE_PATH}`;
    return `${process.env.SITE_URL.replace(/\/$/, '')}${base.endsWith('/') ? base : `${base}/`}`;
  }
  return DEFAULT_SITE_ROOT;
}

function buildPostMarkdown(release) {
  const tag = release.tag_name;
  const version = versionFromTag(tag);
  const date = release.published_at || new Date().toISOString();
  const day = formatDate(date);
  const versionCode = release.body?.match(/versionCode\s+(\d+)/i)?.[1];
  const notes = extractReleaseNotes(release.body, version);
  const releaseUrl =
    release.html_url || `${RELEASES_WEB}/tag/${encodeURIComponent(tag)}`;
  const appUrl = `${siteRoot()}app/`;

  const description = notes[0]
    ? `${notes[0].slice(0, 120)}`
    : `Talkghost ${version} 版本更新记录。`;

  const notesMarkdown = notes.length
    ? notes.map((note) => `- ${note}`).join('\n')
    : '这个版本在 GitHub Release 中没有填写具体更新说明。可前往原始发布页查看发布资产或后续补充内容。';

  const prereleaseSuffix = release.prerelease ? '（预发布）' : '';
  const versionCodeLine = versionCode ? `  \n> **版本编号**：${versionCode}` : '';

  return `---
title: "Talkghost v${version} 更新日志${prereleaseSuffix}"
description: ${quoteFrontmatter(description)}
pubDate: ${date}
category: "App 更新"
tags: ["Talkghost", "App更新"]
draft: false
hidden: false
---

> **版本**：[${tag}](${releaseUrl})${prereleaseSuffix}  
> **发布时间**：${day}${versionCodeLine}  
> **下载与备用线路**：[前往 App 下载页](${appUrl})

## 更新内容

${notesMarkdown}

## 发布链接

- [GitHub Release：${release.name || tag}](${releaseUrl})
- [全部 Release](${RELEASES_WEB})
- [App 下载与安装说明](${appUrl})
`;
}

async function fetchReleases() {
  if (process.env.APP_RELEASES_FILE) {
    const raw = fs.readFileSync(process.env.APP_RELEASES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : parsed.releases;
  }

  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'willow-blog-release-sync',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;

  const releases = [];
  for (let page = 1; page <= 10; page += 1) {
    const response = await fetch(
      `${API_ROOT}/releases?per_page=100&page=${page}`,
      { headers },
    );
    if (!response.ok) {
      throw new Error(`GitHub Releases API ${response.status}: ${await response.text()}`);
    }
    const batch = await response.json();
    if (!Array.isArray(batch)) throw new Error('GitHub Releases API 返回格式异常');
    releases.push(...batch);
    if (batch.length < 100) break;
  }
  return releases;
}

function readManifest() {
  try {
    return JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  } catch {
    return { version: 1, releases: {} };
  }
}

async function main() {
  const releases = (await fetchReleases())
    .filter((release) => !release.draft && release.tag_name)
    .sort((a, b) => {
      const left = Date.parse(a.published_at || '') || 0;
      const right = Date.parse(b.published_at || '') || 0;
      return left - right;
    });

  fs.mkdirSync(POSTS_DIR, { recursive: true });
  fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });

  const manifest = readManifest();
  manifest.version = 1;
  manifest.releases ||= {};

  let created = 0;
  let skipped = 0;
  let manifestDirty = false;

  for (const release of releases) {
    const id = String(release.id);
    const tag = release.tag_name;
    const version = versionFromTag(tag);
    const slug = slugFromTag(tag);
    const fileName = `${slug}.md`;
    const relativePath = path.relative(ROOT, path.join(POSTS_DIR, fileName));
    const filePath = path.join(POSTS_DIR, fileName);
    const exists = fs.existsSync(filePath);
    const recorded = manifest.releases[id];

    if (recorded || exists) {
      const nextStatus = exists ? 'present' : 'deleted-by-owner';
      if (!recorded || recorded.slug !== slug || recorded.status !== nextStatus) {
        manifest.releases[id] = {
          tag,
          version,
          slug,
          path: relativePath,
          publishedAt: release.published_at || null,
          status: nextStatus,
          syncedAt: recorded?.syncedAt || null,
        };
        manifestDirty = true;
      }
      skipped += 1;
      continue;
    }

    fs.writeFileSync(filePath, buildPostMarkdown(release), 'utf8');
    manifest.releases[id] = {
      tag,
      version,
      slug,
      path: relativePath,
      publishedAt: release.published_at || null,
      status: 'created',
      syncedAt: new Date().toISOString(),
    };
    manifestDirty = true;
    created += 1;
  }

  if (manifestDirty || !fs.existsSync(MANIFEST_PATH)) {
    fs.writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
  }

  console.log(`[sync-app-posts] releases=${releases.length}, created=${created}, skipped=${skipped}`);
}

const isMain =
  process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMain) {
  main().catch((error) => {
    console.error('[sync-app-posts] failed:', error);
    process.exitCode = 1;
  });
}
