import {hero,photo,link,icon} from './layout.mjs'
import {selection,url} from './work.mjs'
export const home=hero+selection+`
<section class="dark section"><div class="wrap research"><h2>Industry &amp; research</h2><div>
<p>My first internship took me into quality assurance at Lion Brewery. A year later, I joined the Advanced Materials Laboratory at SLINTEC to study graphene oxide synthesis.</p>
${link('~/experience/','Explore my experience','textlink','right')}</div></div></section>
<section class="wrap section paired"><div>${photo(1)}</div><div><h2>Beyond engineering</h2>
<p>At Peradeniya, I’ve hosted Colours Night, earned Full Colours in table tennis and taken on the vice-presidency of our chemical engineering society.</p>
${link('~/beyond-engineering/','Explore university life','textlink','right')}</div></section>`
export const experience=`<div class="wrap section"><h1>Experience</h1>
<section class="entry" id="slintec"><div><p class="eyebrow">September – November 2026</p><p>Research Intern<br>Advanced Materials Laboratory</p></div>
<div><h2>Sri Lanka Institute of Nanotechnology</h2>
<p>At SLINTEC, I worked on the experimental part of a comparison between four chemical routes to graphene oxide. The work has continued beyond the laboratory through an ongoing life cycle assessment.</p>
${link(url(0),'Graphene oxide research')}</div></section>
<section class="entry"><div><p class="eyebrow">August – November 2025</p><p>Intern<br>Quality Assurance Department</p></div>
<div><h2>Lion Brewery (Ceylon) PLC</h2>
<p>I tested water and beer as part of the brewery’s quality assurance programme. My work included measuring pH and chlorine, counting yeast cells and testing colour. I also helped with microbial sampling and batch documentation.</p>
<p>I observed how the brewery handled fermentation, wastewater treatment and process control.</p></div></section></div>
<section class="section sage"><div class="wrap research"><div><h2>Education</h2><h3>University of Peradeniya</h3>
<p>B.Sc. Engineering (Honours) in Chemical and Process Engineering, 2023–present. I’m in my fourth year and finished my third year with a cumulative GPA of 3.83/4.00.</p>
<h3>Pushpadana Girls’ College, Kandy</h3><p>G.C.E. Advanced Level · 2 As and 1 B<br>G.C.E. Ordinary Level · 9 As</p></div>
<div><h2>Technical skills</h2><dl>
<dt>Computation</dt><dd>Python, Scilab</dd><dt>CFD</dt><dd>SimFlow</dd><dt>Process simulation</dt><dd>COCO-ChemSep</dd><dt>Drafting</dt><dd>AutoCAD</dd><dt>Certification</dt><dd>Lean Six Sigma Yellow Belt</dd><dt>Languages</dt><dd>English and Sinhala</dd></dl></div></div></section>`
const positions=[
 ['2024–25','E/21 Committee Member and Partnership Development Team Member'],
 ['2025–26','Partnership Development Team Lead'],
 ['2026','PROMODE Organizing Committee Member'],
 ['2026–27','Vice-President']
]
const groups=[
 ['IET On Campus','2024–present','As an E/21 Committee Member in 2024–25, I chaired events including <i>Beyond the Bachelor</i>. I served as Secretary in 2025–26 and have been a student member of the Institution of Engineering and Technology since 2025.'],
 ['IEEE Women in Engineering','2025–present','I joined the editorial team of the University of Peradeniya Student Branch Affinity Group in 2025–26 and became Editorial Team Lead in 2026.'],
 ['Engineering Mathematics Society','2025–present','Member, Faculty of Engineering, University of Peradeniya.'],
 ['Hill Capital Toastmasters Club','2022–present','I served as Club Secretary in 2023–24, then as Assistant Area Director for Area F3, District 82 of Toastmasters International in 2024–25.']
]
const gallery=(i,caption)=>`<figure>${photo(i)}<figcaption>${caption} · GAUGE</figcaption></figure>`
export const beyond=`<div class="wrap section life"><h1>Beyond engineering</h1><nav class="subnav" aria-label="On this page"><a href="#leadership">Leadership</a><a href="#sport">Table tennis</a><a href="#speaking">Speaking &amp; creative work</a></nav>
<section id="leadership" class="paired"><div><p class="eyebrow">Leadership &amp; student societies</p>
<h2>From partnerships to the vice-presidency</h2>
<p>I joined the Society of Chemical and Process Engineering Students (SCaPES) at Peradeniya in 2024. I went on to lead the partnership development team before becoming Vice-President for 2026–27.</p>
<dl>${positions.map(([d,name])=>`<dt>${d}</dt><dd>${name}</dd>`).join('')}</dl></div>${gallery(2,'SCaPES · PROMODE 5.0')}</section>
<div class="groups">${groups.map(([name,date,body])=>`<section><p class="eyebrow">${date}</p><h3>${name}</h3><p>${body}</p></section>`).join('')}</div></div>
<section class="sport section" id="sport"><div class="wrap"><div class="paired">
<div><p class="eyebrow">University of Peradeniya</p><h2>Table tennis</h2>
<p>I’ve played since 2010. After captaining my school team at Pushpadana Girls’ College in 2020–21, I joined the university team in 2023.</p></div><img loading="lazy" src="~/assets/court.svg" width="800" height="540" alt=""></div>
<div class="timeline">
<div><p class="eyebrow">2024</p><h3>Recognition Colours</h3></div>
<div><p class="eyebrow">2025</p><h3>Half Colours</h3><p>I represented Peradeniya at the Sri Lanka University Games. Our team placed fourth.</p></div>
<div><p class="eyebrow">2026</p><h3>Full Colours</h3><p>As Vice-Captain, I co-led our team to third place at the Sri Lanka Inter-University Games.</p></div></div></div></section>
<section id="speaking" class="wrap section"><div class="paired">${gallery(1,'At the lectern · PROMODE 5.0, 2026')}
<div><p class="eyebrow">Public speaking</p><h2>At the microphone</h2>
<p>I’ve hosted department and society programmes since 2023, as well as faculty ceremonies. I was the compere for the university’s Colours Night in 2024 and 2025 and the Faculty of Engineering Freshers’ Event in 2025.</p></div></div>
<div class="groups"><section><h3>Debating</h3><p>My team reached the top four at the REXTRO ’25 TechTalks Debating Competition, organized by the Faculty of Engineering at the University of Ruhuna.</p></section>
<section><h3>Campaigns &amp; videography</h3><p>I contributed to promotions for the <i>Wasanthaye Aga</i> musical show and student society campaigns. I’ve also worked with others on videos and content for university, faculty and society events.</p></section></div></section>`

