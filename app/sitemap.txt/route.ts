import sitemap from '../sitemap';

export function GET() {
  const urls = sitemap().map(({url}) => url).join('\n');

  return new Response(`${urls}\n`, {
    headers: {'Content-Type': 'text/plain; charset=utf-8'},
  });
}
