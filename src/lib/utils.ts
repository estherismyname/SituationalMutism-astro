export function isPublished(dateStr: string): boolean {
  const now = new Date();
  const londonDate = new Date(now.toLocaleString('en-US', { timeZone: 'Europe/London' }));
  const pubDate = new Date(dateStr + 'T00:00:00');
  return pubDate <= londonDate;
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
