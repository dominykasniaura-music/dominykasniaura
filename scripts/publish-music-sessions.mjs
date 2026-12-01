import { readFile, writeFile } from 'node:fs/promises';

// Keep non-production deploys noindex, even if this script is run manually.
if (process.env.CONTEXT === 'production') {
  const pages = ['uzsiemimai/', 'en/music-lessons/'];
  for (const page of pages) {
    const file = new URL('../dist/' + page + 'index.html', import.meta.url);
    const html = await readFile(file, 'utf8');
    const published = html
      .replace('  <!-- Preview branch: keep noindex until the approved landing page launches. -->\n', '')
      .replace('<meta name="robots" content="noindex, nofollow">', '<meta name="robots" content="index, follow">');
    if (!published.includes('<meta name="robots" content="index, follow">')) {
      throw new Error('Expected indexing metadata missing in ' + page);
    }
    await writeFile(file, published, 'utf8');
  }
  const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n'
    + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + pages.map(page => '  <url><loc>https://dominykasniaura.lt/' + page + '</loc></url>').join('\n')
    + '\n</urlset>\n';
  await writeFile(new URL('../dist/music-sessions-sitemap.xml', import.meta.url), sitemap, 'utf8');
}
