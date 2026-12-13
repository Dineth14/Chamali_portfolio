import {writeFileSync} from 'node:fs'
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
function draw(name,width,height,content){
 writeFileSync('static/'+name+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none">${content}</svg>`)
}
draw('wave',1100,600,repeat(45,i=>`<path d="M0 ${366+i*4} C 195 ${212+i*6}, 283 ${619-i*1.5}, 490 ${350-i*1.8} S 806 ${95+i*11}, 1100 ${120-i*2.6}" stroke="#778976" stroke-width=".82"/>`))
draw('layers',1000,680,`<defs>
<linearGradient id="bg" x2="1" y2="1"><stop stop-color="#153731"/><stop offset="1" stop-color="#48665a"/></linearGradient>
<linearGradient id="leaf" x2=".72" y2=".8"><stop stop-color="#c8d9bb" stop-opacity=".78"/><stop offset=".58" stop-color="#528778" stop-opacity=".62"/><stop offset="1" stop-color="#102f29" stop-opacity=".95"/></linearGradient>
<pattern id="ruling" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><path d="M0 0V8 M0 0H8" stroke="#c5dcc7" opacity=".7" stroke-width=".8"/></pattern>
</defs><path fill="url(#bg)" d="M0 0H1000V680H0Z"/>
${repeat(6,i=>`<g transform="translate(500 ${476-i*54}) scale(1 .44) rotate(${31+i*1.6})"><rect x="-266" y="-266" width="532" height="532" fill="url(#leaf)" stroke="#d6ddbd" stroke-width="2"/><rect x="-266" y="-266" width="532" height="532" fill="url(#ruling)"/></g>`)}`)

draw('crystal',1000,680,`<defs>
<linearGradient id="ground" x2=".9" y2=".6"><stop stop-color="#efe7d8"/><stop offset="1" stop-color="#d9bda6"/></linearGradient>
<linearGradient id="glass" x2="1" y2=".4"><stop stop-color="#fff8e9" stop-opacity=".76"/><stop offset=".66" stop-color="#c4876b" stop-opacity=".45"/><stop offset="1" stop-color="#955540" stop-opacity=".76"/></linearGradient></defs>
<path fill="url(#ground)" d="M0 0H1000V680H0Z"/>
<g stroke="#9a5944" stroke-width="1" opacity=".48"><circle cx="500" cy="340" r="301"/><circle cx="500" cy="340" r="237"/><path d="M500 0V680M0 340H1000M0 680 1000 0M0 0 1000 680"/></g>
${[[355,410,-43,.86],[615,389,48,.94],[491,315,11,1.15],[535,490,78,.55]].map(([x,y,r,s])=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" stroke="#905741" stroke-linejoin="round">
<path fill="url(#glass)" d="M0-230 121-105 110 126 5 228-115 132-125-110Z"/>
<path fill="#fffbf4" fill-opacity=".42" d="M0-230-55-86-40 151-115 132-125-110Z"/>
<path fill="url(#glass)" d="M121-105 45-70 40 145 110 126Z M-40 151 5 228 40 145Z"/>
<path fill="#fff7ef" fill-opacity=".45" d="M0-230 45-70-55-86Z"/>
<path d="M-55-86 45-70 40 145-40 151Z M-125-110-55-86 M40 145 5 228"/>
</g>`).join('')}`)
draw('steel',1000,680,`<defs><pattern id="plan" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M0 34V0H34" stroke="#a5c6d2" stroke-width="1" opacity=".4"/></pattern>
<linearGradient id="steel"><stop stop-color="#324e61"/><stop offset=".42" stop-color="#aec7d0"/><stop offset=".7" stop-color="#4a6a7e"/><stop offset="1" stop-color="#253f54"/></linearGradient></defs>
<path fill="#334f62" d="M0 0H1000V680H0Z"/><path fill="url(#plan)" d="M0 0H1000V680H0Z"/>
<g stroke="#dae6e4" stroke-width="1.3">
${repeat(7,i=>`<g transform="translate(${i*114+155} ${i%2?255:125})">
<path d="M-46 0v410q46 34 92 0V0" fill="url(#steel)"/><ellipse rx="46" ry="16" fill="#839cab"/><ellipse rx="32" ry="10" fill="#263f52"/>
${repeat(12,j=>`<path d="M-46 ${j*33+20}q46 34 92 0" opacity=".52"/>`)}
<path d="M0-260V560M-140 0H140" stroke-dasharray="22 4 3 4"/>
</g>`)}</g>`)
draw('court',800,540,`<defs><pattern id="dots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2" fill="#edc8ac" opacity=".45"/></pattern></defs>
<g transform="rotate(-34 400 270)" stroke="#e8c7ad" stroke-width="2"><path d="M-45 175h890M460 -200v940M483-200v940"/>
<g transform="rotate(61 310 268)"><path d="M272 340 263 545H346L337 340" fill="#ba8670"/><ellipse fill="#9e4b4d" cx="305" cy="204" rx="158" ry="176"/><ellipse fill="url(#dots)" cx="305" cy="204" rx="146" ry="164"/></g>
<circle cx="619" cy="305" r="44" fill="#f5e8d3"/><path d="M615 345Q693 598 846 412" stroke-dasharray="6 9"/></g>`)
