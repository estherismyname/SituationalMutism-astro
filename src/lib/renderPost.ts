import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeRaw from 'rehype-raw';
import rehypeStringify from 'rehype-stringify';
import { escapeHtml } from './utils';

export interface RenderedPost {
  contentHtml: string;
  disclaimerHtml: string;
  relatedHtml: string;
}

export async function renderPostContent(rawContent: string): Promise<RenderedPost> {
  let bodyRaw = rawContent;

  // Extract disclaimer
  let disclaimerHtml = '';
  const disclaimerMatch = bodyRaw.match(/\*Disclaimer:(.+?)\*/s);
  if (disclaimerMatch) {
    disclaimerHtml = `<div class="post-disclaimer"><strong>Disclaimer:</strong>${escapeHtml(disclaimerMatch[1])}</div>`;
    bodyRaw = bodyRaw.replace(disclaimerMatch[0], '');
  }

  // Extract related posts
  let relatedHtml = '';
  const relatedMatch = bodyRaw.match(/\*\*Related posts:\*\*\s*\n((?:- .+\n?)+)/i);
  if (relatedMatch) {
    const linkMatches = [...relatedMatch[1].matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)];
    if (linkMatches.length > 0) {
      const items = linkMatches
        .map((l) => `<li><a href="${escapeHtml(l[2])}">${escapeHtml(l[1])}</a></li>`)
        .join('');
      relatedHtml = `<div class="post-related"><h3>Related posts</h3><ul>${items}</ul></div>`;
    }
    bodyRaw = bodyRaw.replace(relatedMatch[0], '');
  }

  // Parse markdown to HTML
  const result = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeStringify)
    .process(bodyRaw);

  let contentHtml = String(result);

  // Remove H1 tags (title is in the header already)
  contentHtml = contentHtml.replace(/<h1[^>]*>.*?<\/h1>/gi, '');

  // Add target="_blank" rel="noopener" to external links
  contentHtml = contentHtml.replace(
    /<a\s+href="(https?:\/\/(?!.*situationalmutism\.com)[^"]+)"/g,
    '<a href="$1" target="_blank" rel="noopener"'
  );

  return { contentHtml, disclaimerHtml, relatedHtml };
}

/**
 * Split HTML content at the first <h2> whose text matches `heading`.
 * Returns [beforeHtml, afterHtml] where the chart should go between them.
 * The h2 tag itself is included at the end of `beforeHtml`.
 */
export function splitAtHeading(html: string, heading: string): [string, string] | null {
  const escaped = heading
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    .replace(/'/g, "['\u2018\u2019\u0027]");
  const pattern = new RegExp(
    `(<h2[^>]*>\\s*${escaped}\\s*</h2>)`,
    'i'
  );
  const match = html.match(pattern);
  if (!match || match.index === undefined) return null;
  const splitPoint = match.index + match[0].length;
  return [html.slice(0, splitPoint), html.slice(splitPoint)];
}
