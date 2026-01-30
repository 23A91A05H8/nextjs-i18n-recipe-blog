const fs = require('fs');
const path = require('path');

// 🔹 Mock recipe slugs (same ones your CMS returns)
const recipeSlugs = ['classic-paella'];

const locales = ['en', 'es', 'fr'];
const baseUrl = 'http://localhost:3000';

const urls = [];

// Homepage + recipes list
locales.forEach((locale) => {
  urls.push(`${baseUrl}/${locale}`);
  urls.push(`${baseUrl}/${locale}/recipes`);

  recipeSlugs.forEach((slug) => {
    urls.push(`${baseUrl}/${locale}/recipes/${slug}`);
  });
});

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `
  <url>
    <loc>${url}</loc>
  </url>`
  )
  .join('')}
</urlset>
`;

const publicPath = path.join(process.cwd(), 'public', 'sitemap.xml');
fs.writeFileSync(publicPath, sitemap);

console.log('✅ Sitemap generated at public/sitemap.xml');
