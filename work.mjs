import {icon,link,graphene} from './layout.mjs'
export const projects=[
 ['graphene-oxide-lca','Graphene oxide synthesis & life cycle assessment','Materials engineering','LCA ongoing','I investigated four synthesis routes at SLINTEC. I’m now comparing their environmental impacts.','layers','Translucent sheets stacked at different angles'],
 ['pharmaceutical-crystallization','Pharmaceutical crystallization under nanoconfinement','Undergraduate research · CP407','Ongoing','How do surfaces and nanoscale spaces influence the way pharmaceutical ingredients crystallize?','crystal','Translucent copper facets inside concentric circles'],
 ['meg-process-design','High-purity monoethylene glycol from ethylene','Process design','Ongoing','My final-year design project focuses on the process needed to produce high-purity monoethylene glycol.','steel','Steel-blue cylindrical forms on a drafting grid']
]
export const url=i=>'~/work/'+projects[i][0]+'/'
const art=i=>`<img src="~/assets/${projects[i][5]}.svg" width="1000" height="680" alt="${projects[i][6]}" loading="lazy">`
const figure=i=>`<figure>${art(i)}<figcaption>${['Layered sheets','Crystal geometry','Industrial forms'][i]} · Concept illustration</figcaption></figure>`
export const selection=`<section class="wrap section" id="selected">
<div class="section-head"><h2>Selected work</h2>${link('~/work/','View all work','textlink','right')}</div>
<div class="features">${projects.map(([,title,field,status,description],i)=>`<a class="story" href="${url(i)}">
<div class="art">${art(i)}<small>Concept illustration</small></div><div>
<p class="eyebrow">${field} <span> / </span> ${status}</p>
<h3>${title}</h3><p>${description}</p><span class="textlink">Read case study ${icon('upRight')}</span>
</div></a>`).join('')}</div></section>`
export const work=`<div class="wrap section"><h1>Engineering &amp; research</h1>
<div class="index">${[...projects,['engineering-projects','Engineering project collection','Coursework & competition','Seven projects','','','']].map(([,title,field,status],i)=>`
<a href="${i===3?'~/work/engineering-projects/':url(i)}"><span class="num">0${i+1}</span>${i===3?'<span class="collection-icon">'+icon('book')+'</span>':art(i)}
<div><p class="eyebrow">${field} &nbsp; / &nbsp; ${status}</p><h2>${title}</h2></div>${icon('upRight')}</a>`).join('')}</div>
<p class="note">Project artwork is conceptual.</p></div>`
const back=`<a class="back" href="~/work/">${icon('left')} All work</a>`
const next=i=>`<div class="next wrap">${back}${link(url(i),'Next case study','textlink','right')}</div>`
export const cases=[
graphene+`<section class="dark section"><div class="wrap research"><div><p class="eyebrow">Research question</p>
<h2>How does the choice of synthesis route affect the environmental impact of graphene oxide?</h2></div>
<div><h3>Experimental synthesis</h3><p>During my September–November 2026 internship, I investigated four chemical routes to synthesize graphene oxide in the Advanced Materials Laboratory at the Sri Lanka Institute of Nanotechnology (SLINTEC).</p>
<h3>Comparative assessment</h3><p>With the experimental synthesis complete, I’m using life cycle assessment (LCA) to compare the four routes. This phase is still in progress.</p>
${link('~/experience/#slintec','About the internship')}</div></div></section>`+next(1),
`<article class="mineral"><div class="wrap case-start">${back}
<div class="pharma">${figure(1)}<div><p class="eyebrow">CP407 · Undergraduate research · Ongoing</p>
<h1>Pharmaceutical crystallization <em>under nanoconfinement</em></h1>
<p>My research asks how active pharmaceutical ingredients (APIs) form crystals inside nanoscale chambers.</p></div></div></div></article>
<section class="wrap section questions"><h2>Two questions guide the study</h2>
<div><h3>Surface properties</h3><p>How do the properties of the chamber surface influence crystal formation?</p></div>
<div><h3>Confinement</h3><p>How does crystallization behaviour change with the conditions inside the confined space?</p></div></section>`+next(2),
`<article class="blueprint"><div class="wrap case-start">${back}
<div class="meg"><p class="eyebrow">Final-year process design &nbsp; / &nbsp; Ongoing</p>
<h1>Process design for high-purity monoethylene glycol production</h1></div>
<div class="spec">${figure(2)}<div><h2>Design brief</h2>
<p>I’m working on the design of a chemical process to produce high-purity monoethylene glycol (MEG) from ethylene.</p>
<dl><dt>Feedstock</dt><dd>Ethylene</dd><dt>Target product</dt><dd>High-purity MEG</dd><dt>Stage</dt><dd>Design in progress</dd></dl></div></div>
</div></article>`+next(0)]
const collection=[
 ['Process engineering &amp; equipment design','Air conditioning system design','Heat exchanger design'],
 ['Materials engineering','Layered double hydroxide nanosheets','I reviewed the literature on how researchers prepare and use these nanosheets, and the challenges of producing them at scale.'],
 ['Process control','Dynamic control of a membrane electrolysis cell','I developed and simulated a control system in Scilab to maintain sodium hydroxide concentration as power input fluctuated.'],
 ['Computational fluid dynamics','Turbulent flow in a junction system','I used SimFlow to investigate turbulent flow, drawing on a published study.'],
 ['Biochemical engineering','Ethanol production with free and immobilized yeast','I used redox titration to compare ethanol production with free and immobilized <i>Saccharomyces cerevisiae</i>.'],
 ['Sustainable bioprocessing','Biosurfactant production from waste materials','For the SCaPES PROMODE 2025 competition, I explored the use of waste materials to produce biosurfactants.']
]
export const additional=`<div class="wrap case-start">${back}<h1 class="collection-heading">Engineering projects</h1>
${collection.map(([field,title,body],i)=>`<section class="entry"><div class="eyebrow">${field}</div><div><h2>${title}</h2>${i?'<p>'+body+'</p>':'<h2>'+body+'</h2>'}</div></section>`).join('')}</div>`

