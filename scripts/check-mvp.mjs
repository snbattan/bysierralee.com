import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';

const pages = new Map([
  ['/', 'index.html'],
  ['/about', 'about/index.html'],
  ['/links', 'links/index.html'],
  ['/resume', 'resume/index.html'],
]);
const htmlFiles = (await readdir('dist', { recursive: true })).filter((file) => file.endsWith('.html'));
assert.deepEqual(htmlFiles.sort(), [...pages.values(), '404.html'].sort(), 'Unexpected public HTML route');

for (const [route, file] of pages) {
  const html = await readFile(`dist/${file}`, 'utf8');
  const navigation = html.match(/<nav aria-label="Main"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(navigation, `Missing primary navigation at ${route}`);
  const expectedNav = route === "/" ? ["/", "/links", "/about", "/resume"] : route === "/links" ? ["/"] : [...pages.keys()];
  assert.deepEqual([...navigation.matchAll(/href="([^"]+)"/g)].map((entry) => entry[1]), expectedNav);
  if (route !== "/links") assert.ok(navigation.includes(`href="${route}" aria-current="page"`), `Missing active navigation at ${route}`);
  assert.ok(html.includes(`href="https://bysierralee.com${route}"`), `Missing canonical at ${route}`);
  assert.doesNotMatch(html, /href="\/(?:closet|story|privacy|terms|cookies)(?:[/"#?])/);
}
const sitemap = await readFile('dist/sitemap.xml', 'utf8');
assert.deepEqual(
  [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((entry) => entry[1]),
  [...pages.keys()].map((route) => `https://bysierralee.com${route}`),
);
assert.match(await readFile('dist/404.html', 'utf8'), /name="robots" content="noindex"/);
console.log('MVP route, navigation, canonical, sitemap, and 404 checks passed.');
