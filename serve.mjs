import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
import {extname} from 'node:path'
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.woff2':'font/woff2','.js':'text/javascript','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.pdf':'application/pdf','.txt':'text/plain'}
export function serve(port=4173){
 return createServer((req,res)=>{
  const path=req.url.split('?')[0]
  const file=path.endsWith('/')?path+'index.html':path
  if(!/^[a-z0-9/-]+\.[a-z0-9]+$/i.test(file)||!types[extname(file)]||!/^127\.0\.0\.1:\d+$/.test(req.headers.host)){
   res.writeHead(404).end()
   return
  }
  try{
   const data=readFileSync(new URL('./preview'+file,import.meta.url))
   res.writeHead(200,{'Content-Type':types[extname(file)],'Cache-Control':'no-store','Cross-Origin-Resource-Policy':'same-origin','X-Frame-Options':'DENY'})
   res.end(data)
  }catch{res.writeHead(404).end()}
 }).listen(port,'127.0.0.1')
}
if(process.argv[1]?.endsWith('serve.mjs'))serve().on('listening',()=>console.log('Local preview at http://127.0.0.1:4173/'))

