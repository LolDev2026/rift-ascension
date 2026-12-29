// tools/unpack.cjs — extrait les assets base64 vers src/
const fs=require('node:fs'),path=require('node:path')
const root=path.join(__dirname,'..'),file=path.join(root,'Rift-Serveur.cjs'),out=path.join(root,'src')
const src=fs.readFileSync(file,'utf8')
const line=src.split('\n').find(l=>l.startsWith('const assets={'))
if(!line)throw Error('ligne "const assets=" introuvable')
const map=JSON.parse(line.slice('const assets='.length).replace(/;\s*$/,''))
fs.mkdirSync(out,{recursive:true})
for(const [name,b64] of Object.entries(map)){fs.writeFileSync(path.join(out,name),Buffer.from(b64,'base64'));console.log('extrait',name)}