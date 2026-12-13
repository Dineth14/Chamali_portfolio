import {existsSync} from 'node:fs'
import {fileURLToPath} from 'node:url'

export const pages = process.argv.includes('--pages')
export const release = pages || process.argv.includes('--release')
export const media = fileURLToPath(new URL(release ? '../approved/' : '../review/media/',import.meta.url))
export const cv = 'Chamali-Galagoda-CV.pdf'
export const hasCV = !pages && existsSync(media+cv)
export const files = []

// Only use complete image pairs. No media folder is needed for a source-only preview.
const photos = {
 portrait: [420,508,'Chamali Galagoda at PROMODE 5.0','PROMODE 5.0, 2026 · GAUGE'],
 podium: [886,644,'Chamali speaking at a lectern with a microphone','SCaPES · PROMODE 5.0, 2026 · GAUGE'],
 'colours-2024': [1280,960,'Chamali with three others in front of the red Colours Awards Ceremony backdrop','University of Peradeniya · Colours Night 2024'],
 'colours-2025': [852,1280,'Chamali and a co-host speaking from the podium at Colours Night','Colours Night 2025 · perabeats'],
 'techno-2026': [1600,1066,'Chamali beside a display of samples at the SLINTEC exhibition stand','SLINTEC stand · Techno 2026 exhibition']
}
for(const name of Object.keys(photos)){
 const pair = [name+'.webp',name+'-sm.webp']
 if(!pages && pair.every(file=>existsSync(media+file))) files.push(...pair)
}
export function photo(name,eager=false){
 if(!files.includes(name+'.webp')) return ''
 const [w,h,alt] = photos[name]
 return `<img src="~/assets/${name}.webp" srcset="~/assets/${name}-sm.webp 320w, ~/assets/${name}.webp ${w}w" sizes="(max-width: 920px) 88vw, min(42vw, ${w}px)" alt="${alt}" width="${w}" height="${h}" ${eager?'fetchpriority="high"':'loading="lazy"'}>`
}
export function gallery(name){
 const image = photo(name,name==='techno-2026'||name==='podium')
 return image ? `<figure>${image}<figcaption>${photos[name][3]}</figcaption></figure>` : ''
}
