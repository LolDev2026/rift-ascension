const fs = require('fs');
const P = 'Rift-Serveur.cjs';
let s = fs.readFileSync(P, 'utf8');
const n = (s.match(/, now, cid\)/g) || []).length;
if (!n) throw new Error('aucune occurrence');
s = s.split(', now, cid)').join(', Math.floor(Date.now() / 1000), cid)');
fs.writeFileSync(P, s);
console.log('x ok · ' + n + ' occurrences');