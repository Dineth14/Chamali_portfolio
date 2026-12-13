import {existsSync} from 'node:fs'
import {fileURLToPath} from 'node:url'

export const pages = process.argv.includes('--pages')
export const release = pages || process.argv.includes('--release')
export const media = fileURLToPath(new URL(release ? '../approved/' : '../review/media/',import.meta.url))
export const cv = 'Chamali-Galagoda-CV.pdf'
export const hasCV = !pages && existsSync(media+cv)
// The build copies only these approved photographs, in both sizes.
const photos = {
 portrait: [420,508,'Chamali Galagoda at PROMODE 5.0','PROMODE 5.0, 2026 · GAUGE'],
 podium: [886,644,'Chamali speaking at a lectern with a microphone','SCaPES · PROMODE 5.0, 2026 · GAUGE'],
 'colours-2024': [1280,960,'Chamali with three others in front of the red Colours Awards Ceremony backdrop','University of Peradeniya · Colours Night 2024'],
 'colours-2025': [852,1280,'Chamali and a co-host speaking from the podium at Colours Night','Colours Night 2025 · perabeats'],
 'techno-2026': [1600,1066,'Chamali beside a display of samples at the SLINTEC exhibition stand','SLINTEC stand · Techno 2026 exhibition']
}
export const photoFiles = Object.keys(photos).flatMap(name=>[name+'.webp',name+'-sm.webp'])

export function photo(name,eager=false){
 const [w,h,alt] = photos[name]
 const sizes = name==='portrait' ? '(max-width: 700px) min(70vw, 345px), (max-width: 1130px) 34vw, min(26vw, 390px)' : `(max-width: 920px) 88vw, min(42vw, ${w}px)`
 return `<img src="~/assets/${name}.webp" srcset="~/assets/${name}-sm.webp 320w, ~/assets/${name}.webp ${w}w" sizes="${sizes}" alt="${alt}" width="${w}" height="${h}" ${eager?'fetchpriority="high"':'loading="lazy"'}>`
}
export function gallery(name){
 const image = photo(name,name==='techno-2026'||name==='podium')
 return `<figure>${image}<figcaption>${photos[name][3]}</figcaption></figure>`
}
