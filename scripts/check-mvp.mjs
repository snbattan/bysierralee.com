import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';

const pages = new Map([
  ['/', 'index.html'],
  ['/links', 'links/index.html'],
  ['/my-story', 'my-story/index.html'],
  ['/dev-work', 'dev-work/index.html'],
]);
const htmlFiles = (await readdir('dist', { recursive: true })).filter((file) => file.endsWith('.html'));
assert.deepEqual(htmlFiles.sort(), [...pages.values(), '404.html'].sort(), 'Unexpected public HTML route');

for (const [route, file] of pages) {
  const html = await readFile(`dist/${file}`, 'utf8');
  const navigation = html.match(/<nav aria-label="Main"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(navigation, `Missing primary navigation at ${route}`);
  const expectedNav = [...pages.keys()];
  const titles = ['Home', 'Links', 'My Story', 'Dev Work'];
  assert.match(html, new RegExp(`<h1 id="page-title"[^>]*>${titles[expectedNav.indexOf(route)]}</h1>`));
  const title = titles[expectedNav.indexOf(route)];
  assert.ok(html.includes(`<title>${title} — Sierra Lee</title>`));
  assert.ok(html.includes(`property="og:title" content="${title}"`));
  assert.match(html, /@bysierralee/);
  assert.match(html, /rel="preload" as="font" type="font\/woff2" href="\/fonts\/TAN-Nimbus\.woff2" crossorigin="anonymous"/);
  assert.match(html, /rel="preload" as="font"[^>]*league-spartan-latin-600-normal[^>]*crossorigin="anonymous"/);
  assert.deepEqual([...navigation.matchAll(/href="([^"]+)"/g)].map((entry) => entry[1]), expectedNav);
  assert.ok(navigation.includes(`href="${route}" aria-current="page"`), `Missing active navigation at ${route}`);
  assert.ok(html.includes(`href="https://bysierralee.com${route}"`), `Missing canonical at ${route}`);
  if (route === '/links') {
    assert.match(html, /href="https:\/\/www\.instagram\.com\/bysierralee\//);
    assert.equal([...html.matchAll(/<img src="\/images\/social\//g)].length, 6);
    assert.equal([...html.matchAll(/href="https:\/\/www\.pinterest\.com\/pin\//g)].length, 6);
    assert.equal([...html.matchAll(/name="social-previews"/g)].length, 2);
    assert.match(html, /href="https:\/\/www\.pinterest\.com\/bysierralee\//);
    assert.match(html, /ShopMy[\s\S]*Coming soon/);
  } else {
    assert.doesNotMatch(html, /Sierra’s links/);
  }
  assert.doesNotMatch(html, /href="\/(?:closet|story|privacy|terms|cookies)(?:[/"#?])/);
}
const sitemap = await readFile('dist/sitemap.xml', 'utf8');
assert.deepEqual(
  [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((entry) => entry[1]),
  [...pages.keys()].map((route) => `https://bysierralee.com${route}`),
);
assert.match(await readFile('dist/404.html', 'utf8'), /name="robots" content="noindex"/);
console.log('MVP route, navigation, canonical, sitemap, and 404 checks passed.');
