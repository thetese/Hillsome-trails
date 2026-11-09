import sanitizeHtml from 'sanitize-html';
import { reviewSources, tripadvisorReviewCount } from '@/lib/reviews';

const RATING_WIDGET_URL = 'https://www.tripadvisor.com/WidgetEmbed-cdsratingsonlynarrow?locationId=32709802&display=true';
const PROP_WIDGET_URL = 'https://www.tripadvisor.com/WidgetEmbed-selfserveprop?locationId=32709802&display=true&border=true&rating=true&nreviews=5&writereviewlink=true';

async function fetchLiveTripadvisor() {
  const [ratingRes, propRes] = await Promise.all([
    fetch(RATING_WIDGET_URL, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) }),
    fetch(PROP_WIDGET_URL, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) }).catch(() => null),
  ]);
  if (!ratingRes.ok) throw Error('Tripadvisor rating widget unavailable');
  const ratingHtml = await ratingRes.text();
  const propHtml = propRes?.ok ? await propRes.text() : '';

  const countMatch = ratingHtml.match(/(\d+)\s+reviews/i);
  const bubbleMatch = ratingHtml.match(/bubble_(\d)(\d)/i);
  const parsedCount = countMatch ? Number(countMatch[1]) : tripadvisorReviewCount;
  const count = Number.isFinite(parsedCount) && parsedCount > 0 ? parsedCount : tripadvisorReviewCount;
  const rating = bubbleMatch ? `${bubbleMatch[1]}.${bubbleMatch[2]}` : '5.0';

  const quotes = [...propHtml.matchAll(/<span class="widSSPQuote">([\s\S]*?)<\/span>/gi)]
    .map(match =>
      sanitizeHtml(match[1], { allowedTags: [], allowedAttributes: {} })
        .replace(/&#x201c;|&#x201d;|&ldquo;|&rdquo;|[“”"]/g, '')
        .trim()
    )
    .filter(Boolean);

  return { rating, count, quotes };
}

export async function GET(request?: Request) {
  const url = request?.url ? new URL(request.url) : null;
  if (url?.searchParams.get('format') === 'json') {
    try {
      const { rating, count, quotes } = await fetchLiveTripadvisor();
      return Response.json(
        { connected: true, rating, count, quotes, source: reviewSources.tripadvisor },
        { headers: { 'Cache-Control': 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400' } }
      );
    } catch {
      return Response.json(
        { connected: false, rating: '5.0', count: tripadvisorReviewCount, quotes: [], source: reviewSources.tripadvisor },
        { headers: { 'Cache-Control': 'public, max-age=60, s-maxage=300' } }
      );
    }
  }

  try {
    const response = await fetch('https://hillsometrails.com/', { next: { revalidate: 3600 }, signal: AbortSignal.timeout(12000) });
    if (response.ok) {
      const html = await response.text();
      const widget = html.length <= 2000000 ? html.match(/<pre class="ti-widget">([\s\S]*?)<\/pre>/)?.[1] : undefined;
      if (widget) {
        const safe = sanitizeHtml(widget, {
          allowedTags: ['div', 'span', 'strong', 'p', 'a', 'img', 'br', 'button'],
          allowedAttributes: { '*': ['class', 'data-*', 'aria-*'], a: ['href', 'target', 'rel'], img: ['src', 'alt', 'width', 'height', 'loading'] },
          allowedSchemes: ['https'],
          allowProtocolRelative: false,
          transformTags: { a: (_tag, attrs) => ({ tagName: 'a', attribs: { ...attrs, target: '_blank', rel: 'noopener noreferrer' } }) },
        });
        const page = `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="https://hillsometrails.com/wp-content/uploads/trustindex-tripadvisor-widget.css"><style>body{margin:0;background:#faf8f1;font-family:Arial,sans-serif}.ti-widget{width:100%!important}.ti-trip .ti-widget-container{padding:10px!important}</style></head><body><pre class="ti-widget">${safe}</pre><script src="https://cdn.trustindex.io/loader.js" defer></script></body></html>`;
        return new Response(page, {
          headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'Cache-Control': 'public, max-age=300, s-maxage=3600',
            'Content-Security-Policy': "default-src 'none'; script-src https://cdn.trustindex.io; style-src 'unsafe-inline' https://hillsometrails.com https://cdn.trustindex.io; img-src https: data:; font-src https:; connect-src https://cdn.trustindex.io; base-uri 'none'; form-action 'none'; frame-ancestors 'self'",
            'X-Content-Type-Options': 'nosniff',
          },
        });
      }
    }
  } catch {
    // Fall through to official Tripadvisor WidgetEmbed feed.
  }

  try {
    const { rating, count, quotes } = await fetchLiveTripadvisor();
    const listItems = quotes.map(q => `<li>“${q}”</li>`).join('');
    const page = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;padding:18px;background:#faf8f1;color:#1b2a1f;font-family:system-ui,-apple-system,sans-serif}.header{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:12px;border-bottom:1px solid rgba(27,42,31,.12)}.score{font-size:16px;font-weight:700}.bubbles{color:#00aa6c;letter-spacing:2px;font-size:18px}ul{margin:14px 0;padding-left:18px;display:grid;gap:8px;font-size:14px;line-height:1.45}a{display:inline-block;margin-top:6px;color:#1b4332;font-weight:600;font-size:14px;text-decoration:none}a:hover{text-decoration:underline}</style></head><body><div class="header"><div><div class="bubbles" aria-label="${rating} out of 5">●●●●●</div><div class="score">${rating} / 5 · ${count} reviews on Tripadvisor</div></div></div>${listItems ? `<ul>${listItems}</ul>` : ''}<a href="${reviewSources.tripadvisor}" target="_blank" rel="noopener noreferrer">Read all ${count} reviews on Tripadvisor ↗</a></body></html>`;
    return new Response(page, {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'public, max-age=300, s-maxage=3600',
        'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; img-src https: data:; base-uri 'none'; form-action 'none'; frame-ancestors 'self'",
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return new Response(
      `<!doctype html><html><body><p>The review feed is temporarily unavailable. Open Tripadvisor to see current reviews.</p><a href="${reviewSources.tripadvisor}" target="_blank" rel="noopener noreferrer">Open Tripadvisor</a></body></html>`,
      { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } }
    );
  }
}
