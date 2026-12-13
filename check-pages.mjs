import assert from 'node:assert/strict'
import {readFileSync, readdirSync, statSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {photoFiles} from './media.mjs'

process.chdir(fileURLToPath(new URL('./dist/', import.meta.url)))
const base = new URL(process.env.PUBLIC_BASE.replace(/\/*$/, '/'))
const files = readdirSync('.', {recursive:true}).map(f=>f.replaceAll('\\','/'))
  .filter(f=>statSync(f).isFile())
const pages = files.filter(f=>f.endsWith('index.html'))
const sitemap = readFileSync('sitemap.xml','utf8')
assert.equal(pages.length, 8)
assert.equal((sitemap.match(/<loc>/g) || []).length, pages.length)
for (const file of files) {
  assert(pages.includes(file) || file === 'sitemap.xml' || photoFiles.some(name=>file==='assets/'+name) ||
    /^assets\/(share\.jpg|[\w-]+\.(svg|css|js|woff2)|[\w-]+-license\.txt)$/.test(file),
    'Unexpected file in the Pages build: '+file)
}

function checkLink(ref, current) {
  if(ref.startsWith('mailto:')) return
  const target = new URL(ref,current)
  assert(target.href.startsWith(base.href), 'Link outside the Pages path: '+target.href)
  const path = target.pathname.slice(base.pathname.length)
  const file = target.pathname.endsWith('/') ? path+'index.html' : path
  assert(files.includes(file), 'Missing target: '+target.href)
  if(target.hash) assert(readFileSync(file,'utf8').includes('id="'+target.hash.slice(1)+'"'),target.href)
}

for (const file of pages) {
  const url = new URL(file.slice(0,-'index.html'.length),base)
  const html = readFileSync(file,'utf8')
  assert(html.includes('rel="canonical" href="'+url.href+'"'),file)
  assert(html.includes('property="og:image" content="'+base.href+'assets/share.jpg"'),file)
  assert(sitemap.includes('<loc>'+url.href+'</loc>'),file)
  assert(!/noindex|\.pdf|~\//i.test(html),file)
  assert(html.includes('subject=CV%20request'),file)
  for (const [,ref] of html.matchAll(/(?:href|src)="([^"]+)"/g)) checkLink(ref,url)
  for (const [,set] of html.matchAll(/srcset="([^"]+)"/g)) {
    for(const src of set.split(',')) checkLink(src.trim().split(/\s+/)[0],url)
  }
  const required = {
    'index.html':['portrait','podium'],
    'experience/index.html':['techno-2026'],
    'beyond-engineering/index.html':['podium','colours-2024','colours-2025']
  }
  for (const name of required[file] || []) {
    assert(html.includes('/assets/'+name+'.webp"') && html.includes('/assets/'+name+'-sm.webp 320w'),
      'Missing responsive photo '+name+' in '+file)
  }
}
for (const [,ref] of readFileSync('assets/site.css','utf8').matchAll(/url\(([^)]+)\)/g)) {
  if(!ref.startsWith('#')) checkLink(ref,new URL('assets/site.css',base))
}
console.log('Verified '+pages.length+' pages, sitemap, links and assets under '+base.href)
