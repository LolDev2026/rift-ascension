// tools/pack.cjs — réinjecte src/ dans la ligne assets
const fs=require('node:fs'),path=require('node:path')
const root=path.join(__dirname,'..'),file=path.join(root,'Rift-Serveur.cjs'),dir=path.join(root,'src')
const map={}
for(const n of fs.readdirSync(dir))map[n]=fs.readFileSync(path.join(dir,n)).toString('base64')
const lines=fs.readFileSync(file,'utf8').split('\n')
const i=lines.findIndex(l=>l.startsWith('const assets={'))
if(i<0)throw Error('ligne assets introuvable')
lines[i]='const assets='+JSON.stringify(map)
fs.writeFileSync(file,lines.join('\n'))
console.log(Object.keys(map).length+' fichiers réinjectés')