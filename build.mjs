import {mkdirSync,writeFileSync,copyFileSync,existsSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {page,photos} from './layout.mjs'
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
const base=process.env.PUBLIC_BASE
const release=process.argv.includes('--release')
const out=release?'dist':'preview'
if(release && (process.env.CONTENT_APPROVED!=='yes'||!base?.startsWith('https://')||!base.endsWith('/')))throw Error('Release requires content clearance and the final HTTPS base URL ending in /')
if(release&&existsSync(out))throw Error('Archive the previous dist folder before creating a new release.')
const media=release?'../approved':'../review/media'
const files=photos.flatMap(([name])=>[name+'.webp',name+'-sm.webp'])
const cv='Chamali-Galagoda-CV.pdf'
for(const f of [...files,cv])if(!existsSync(media+'/'+f))throw Error('Missing '+media+'/'+f)
mkdirSync(out+'/assets',{recursive:true})
for(const f of ['cg.svg','site.css','site.js','share.jpg','layers.svg','crystal.svg','steel.svg','wave.svg','court.svg','newsreader.woff2','dm-sans.woff2','italic.woff2','dm-sans-license.txt','newsreader-license.txt'])
 copyFileSync('static/'+f,out+'/assets/'+f)
for(const f of files)copyFileSync(media+'/'+f,out+'/assets/'+f)
copyFileSync(media+'/'+cv,out+'/'+cv)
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

