import { servicePages } from '../src/data/servicePages.js'
import { getContactUrl } from '../src/data/contact.js'
import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import { seoPages, siteUrl, canonicalPath } from '../src/data/seo.js'
import { faqs, services } from '../src/data/content.js'

assert.equal(new Set(servicePages.map(page => page.path)).size, servicePages.length, 'Unique service routes')
assert.equal(new Set(Object.values(seoPages).map(page => page.title)).size, Object.keys(seoPages).length, 'Unique page titles')

const sitemap = await readFile('dist/sitemap.xml', 'utf8')
assert.match(await readFile('dist/robots.txt', 'utf8'), /Allow: \/\n/)
assert.ok((await readFile('dist/robots.txt', 'utf8')).includes(`${siteUrl}/sitemap.xml`))
for (const [path, page] of Object.entries(seoPages)) {
  assert.ok(path.endsWith('/'), `${path}: canonical uses the final GitHub Pages URL`)
  assert.equal(canonicalPath(path), path)
  assert.equal(canonicalPath(path.slice(0, -1)), path, 'Bare and directory routes select the same metadata')
  const html = await readFile(`dist${path}index.html`, 'utf8')
  for (const otherPath of Object.keys(seoPages).filter(value => value !== '/')) {
    assert.ok(!html.includes(`href="${otherPath.slice(0, -1)}"`), `${path}: avoid linking to redirecting URLs`)
  }
  assert.equal((html.match(/<h1\b/g) || []).length, 1, `${path}: one main heading`)
  assert.equal((html.match(/<title>/g) || []).length, 1, `${path}: one title`)
  assert.ok(html.includes(`<title>${page.title}</title>`))
  assert.equal((html.match(/rel="canonical"/g) || []).length, 1)
  assert.ok(html.includes(`rel="canonical" href="${siteUrl}${path}"`))
  assert.ok(sitemap.includes(`<loc>${siteUrl}${path}</loc>`))
  assert.ok(html.includes(`content="${page.description}"`))
  const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])
  assert.equal(schema.url, `${siteUrl}/`)
  for (const [, asset] of html.matchAll(/(?:src|href)="(\/(?:assets|brand)\/[^"#?]+)"/g)) await access(`dist${asset}`)
  if (path === '/') {
    for (const service of services) assert.ok(html.includes(service.desc), `Missing service: ${service.title}`)
    for (const faq of faqs) assert.ok(html.includes(faq.a), `Missing FAQ: ${faq.q}`)
    assert.equal((html.match(/<details\b/g) || []).length, faqs.length + 1)
    assert.equal((html.match(/data-products-faq/g) || []).length, 1, 'One products FAQ entry')
    assert.ok(html.includes('Quais produtos a Look Code já desenvolveu?'))
  }
  const servicePage = servicePages.find(service => service.path === path)
  if (servicePage) {
    for (const faq of servicePage.faqs) {
      assert.ok(html.includes(faq.question), `${path}: missing question`)
      assert.ok(html.includes(faq.answer), `${path}: missing answer`)
    }
    for (const step of servicePage.example.steps) assert.ok(html.includes(step.description), `${path}: missing example step`)
    assert.ok(html.includes(servicePage.introduction), `${path}: service introduction in initial HTML`)
    assert.ok(html.includes(servicePage.example.title), `${path}: distinct example`)
    assert.equal((html.match(/<details\b/g) || []).length, servicePage.faqs.length)
    assert.ok(html.includes('cenário ilustrativo'))
    assert.ok(html.includes('href="/#services"'), 'Service page navigation returns to the home sections')
    assert.ok(html.includes('href="/"'), 'Service page links to home')
    assert.ok(html.includes(getContactUrl(servicePage.contactMessage)), `${path}: contextual contact CTA`)
    for (const related of servicePages.filter(service => service.path !== path)) {
      assert.ok(html.includes(`href="${related.path}"`), `${path}: link to ${related.path}`)
    }
  }
  if (path === '/') {
    for (const service of servicePages) assert.ok(html.includes(`href="${service.path}"`), `Home links to ${service.path}`)
  }
  console.log(`SEO OK: ${path}`)
}
