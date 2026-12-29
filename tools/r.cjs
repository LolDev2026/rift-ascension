const fs = require('fs');
const P = 'Rift-Serveur.cjs';
let s = fs.readFileSync(P, 'utf8');
const a = 'created_at INTEGER, updated_at INTEGER, code_at INTEGER';
if (!s.includes(a)) throw new Error('schéma captures introuvable');
s = s.replace(a, 'created_at BIGINT, updated_at BIGINT, code_at BIGINT');
fs.writeFileSync(P, s);
console.log('r ok');