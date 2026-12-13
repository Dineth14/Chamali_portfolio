import {outline} from './portrait.mjs'
const paths={
 upRight:'M5 19 19 5M6 5h13v13', right:'M3 12h18m-7-7 7 7-7 7', left:'M21 12H3m7-7-7 7 7 7',down:'M12 3v18M5 14l7 7 7-7',
 mail:'M2 5h20v14H2z M2 6l10 8L22 6', file:'M5 2h9l5 5v15H5z M14 2v6h5M9 12h6m-6 4h6',
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0ZM15 10a3 3 0 1 0-6 0 3 3 0 1 0 6 0Z',
 degree:'M1 9 12 4l11 5-11 5zM5 11v6q7 5 14 0v-6m3-1v7',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 seal:'M19 9A7 7 0 1 1 5 9a7 7 0 1 1 14 0ZM8 15l-1 7 5-3 5 3-1-7M9 9l2 2 4-4',
 menu:'M2 7h20M2 17h20',close:'M4 4l16 16M4 20 20 4', expand:'M3 10V3h7m4 0h7v7m0 4v7h-7m-4 0H3v-7'
}
export const icon=name=>`<svg class="icon ${name}" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.55" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`
export const link=(href,label,style='textlink',symbol='upRight')=>`<a class="${style}" href="${href}">${label}${icon(symbol)}</a>`
export const email='e21142@eng.pdn.ac.lk'
const nav=[['','Home'],['work/','Work'],['experience/','Experience'],['beyond-engineering/','Beyond Engineering']]
const brand='<a class="brand" href="~/" aria-label="Chamali Galagoda home"><img width="61" height="52" src="~/assets/cg.svg" alt="CG"></a>'
export function page(path,title,description,body,extra=''){
 const root='../'.repeat(path.split('/').length-1)||'./'
 const active=nav.findLast(([url])=>path.startsWith(url))
 return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} · Chamali Galagoda</title><meta name="description" content="${description}">
<meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#f9f8f2">
<meta property="og:title" content="${title} · Chamali Galagoda"><meta property="og:description" content="${description}"><meta property="og:type" content="website"><meta property="og:image" content="~/assets/share.jpg"><meta property="og:image:alt" content="Chamali Galagoda · Chemical and Process Engineering">
<link rel="icon" href="~/assets/cg.svg"><link rel="preload" as="font" type="font/woff2" crossorigin href="~/assets/newsreader.woff2">
<link rel="preload" as="font" type="font/woff2" crossorigin href="~/assets/dm-sans.woff2">
<link rel="stylesheet" href="~/assets/site.css">${extra}<script src="~/assets/site.js" defer></script>
</head><body id="top">
<a href="#main" class="skip">Skip to content</a>
<header><div class="wrap bar">${brand}<button id="toggle" aria-label="Menu" aria-controls="nav" aria-expanded="false">${icon('menu')}${icon('close')}</button><nav id="nav" aria-label="Main">${nav.map(entry=>`<a href="~/${entry[0]}" ${active===entry?'aria-current="'+(path===entry[0]?'page':'true')+'"':''}>${entry[1]}</a>`).join('')}<a href="~/Chamali-Galagoda-CV.pdf">CV ${icon('upRight')}</a></nav>
${link('mailto:'+email,'Get in touch','contact')}</div></header>
<main id="main">${body}</main>
<footer><div class="wrap"><div class="end">${brand}${link('mailto:'+email,email)}<a href="#top">Back to top ↑</a></div><div class="credits">© 2026 Chamali Galagoda <span>Event photography by GAUGE · PROMODE 5.0</span></div></div></footer>
</body></html>`.replaceAll('~/',root)
}
export const photos=[
 ['portrait','Chamali Galagoda at the SCaPES PROMODE 5.0 event','PROMODE 5.0, 2026',420,508],
 ['podium','Chamali speaking into a microphone at the lectern','At the lectern, 2026',886,644],
 ['society','Chamali smiling in front of the PROMODE backdrop','SCaPES, 2026',480,524]
]
export function photo(i,eager=false){
 const [file,alt,,w,h]=photos[i]
 return `<img src="~/assets/${file}.webp" srcset="~/assets/${file}-sm.webp 320w, ~/assets/${file}.webp ${w}w" sizes="(max-width: 600px) 86vw, ${w}px" alt="${alt}" width="${w}" height="${h}" ${eager?'fetchpriority="high"':'loading="lazy"'}>`
}
export const hero=`<section class="hero"><div class="wrap intro">
<div class="bio"><h1>Chamali <br>Galagoda</h1>
<p class="role">Chemical &amp; Process Engineering Undergraduate</p>
<p class="location">${icon('pin')}University of Peradeniya, Sri Lanka</p>
<p class="summary">I’m a final-year engineering student interested in nanotechnology, materials engineering, sustainable process design and life cycle assessment.</p>
<div class="actions">${link('#selected','Selected work','button','down')}${link('~/Chamali-Galagoda-CV.pdf',icon('file')+'Curriculum vitae','cv')}</div></div>
<figure class="portraits" aria-label="Portraits by GAUGE">${outline}<div class="frame">
${photos.map((p,i)=>`<div data-caption="${p[2]}" ${i?'hidden':''}>${photo(i,!i)}</div>`).join('')}</div>
<figcaption><span aria-live="polite"><b>01</b> PROMODE 5.0, 2026</span><div class="controls"><button aria-label="Previous photograph">${icon('left')}</button><button aria-label="Next photograph">${icon('right')}</button></div></figcaption></figure>
</div></section>
<section aria-label="Academic highlights" class="highlights"><div class="wrap">
${[['degree','B.Sc. Engineering (Honours)','2023 – Present'],['book','Cumulative GPA · 3.83/4.00','Upon completion of third year'],['seal','Lean Six Sigma','Yellow Belt certification']].map(([id,h,p])=>`<div>${icon(id)}<div><strong>${h}</strong><span>${p}</span></div></div>`).join('')}
</div></section>`
export const graphene=`<div class="wrap case-start">${'<a class="back" href="~/work/">'+icon('left')+'All work</a>'}
<div class="graphene"><div><p class="eyebrow">Materials engineering &amp; nanotechnology</p>
<h1>Graphene oxide</h1><p class="subtitle">Comparative synthesis and environmental assessment</p>
<p class="status">Synthesis completed · LCA ongoing</p></div>
<figure><img src="~/assets/layers.svg" width="1000" height="680" alt="Overlapping translucent green sheets"><figcaption>Layered sheets · Concept illustration</figcaption></figure>
</div></div>`
