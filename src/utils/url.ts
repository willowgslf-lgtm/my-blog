/**
 * 拼接带 GitHub Pages 子路径 base 的站内链接。
 * BASE_URL 始终以 "/" 结尾，例如 "/" 或 "/my-blog/"。
 */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL;
  const clean = path.replace(/^\/+/, '');
  return `${base}${clean}`;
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
