import {mkdirSync,writeFileSync,copyFileSync,existsSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {page} from './layout.mjs'
import {pages,release,media,photoFiles,cv,hasCV} from './media.mjs'
import {projects,work,cases,additional} from './work.mjs'
import {home,experience,beyond} from './life.mjs'

process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const routes=[
 ['','Chemical & Process Engineering','Final-year undergraduate at the University of Peradeniya, Sri Lanka. Research, engineering design, industrial training and university life.',home],
 ['work/','Engineering & research','Materials research, life cycle assessment, process design and engineering projects at Peradeniya.',work],
 ...projects.map(([slug,title,,,desc],i)=>['work/'+slug+'/',title.replace('&','&amp;'),desc,cases[i]]),
 ['work/engineering-projects/','Engineering projects','Seven projects spanning equipment design, nanosheets, electrolysis, CFD and bioprocessing.',additional],
 ['experience/','Experience','Materials research at SLINTEC and quality assurance at Lion Brewery, alongside education and technical tools.',experience],
 ['beyond-engineering/','Beyond engineering','SCaPES leadership, university table tennis, hosting Colours Night and creative collaborations.',beyond]
]
const base=process.env.PUBLIC_BASE?.replace(/\/*$/, '/')
const out=release?'dist':'preview'
if(release){
 const site=new URL(base)
 if(site.protocol!=='https:'||site.username||site.password||site.search||site.hash||site.href!==base)
  throw Error('PUBLIC_BASE must be an HTTPS site URL without credentials, query or fragment')
 if(!pages && process.env.CONTENT_APPROVED!=='yes')throw Error('Approve the content before building with local release media')
}
if(release&&existsSync(out))throw Error('Archive the previous dist folder before creating a new release.')
mkdirSync(out+'/assets',{recursive:true})
for(const f of ['cg.svg','site.css','site.js','share.jpg','layers.svg','crystal.svg','steel.svg','wave.svg','court.svg','newsreader.woff2','dm-sans.woff2','italic.woff2','dm-sans-license.txt','newsreader-license.txt'])
 copyFileSync('static/'+f,out+'/assets/'+f)
for(const f of photoFiles)copyFileSync('static/photos/'+f,out+'/assets/'+f)
if(hasCV)copyFileSync(media+cv,out+'/'+cv)
for(const [path,title,description,body] of routes){
 mkdirSync(out+'/'+path,{recursive:true})
 let html=page(path,title,description,body)
 if(!release)html=html.replace(/href="([^"]*\/)(#[^"]*)?"/g,'href="$1index.html$2"')
   .replace(/<link rel="preload"[^>]*>/g,'')
 if(release)html=html.replace('<meta name="robots" content="noindex,nofollow">','<link rel="canonical" href="'+base+path+'"><meta property="og:url" content="'+base+path+'">')
 .replace(/property="og:image" content="[^"]+"/,'property="og:image" content="'+base+'assets/share.jpg"')
 writeFileSync(out+'/'+path+'index.html',html)
}
if(release)writeFileSync(out+'/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.map(([path])=>'<url><loc>'+base+path+'</loc></url>').join('')+'</urlset>')
console.log('Generated '+routes.length+' pages in '+out)

