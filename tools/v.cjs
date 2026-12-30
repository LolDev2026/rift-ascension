const fs = require('fs');
const P = 'Rift-Serveur.cjs';
let s = fs.readFileSync(P, 'utf8');
const a = "        if (st.startsWith('w:')) {";
if (!s.includes(a)) throw new Error('branche valide introuvable');
s = s.replace(a, '        if (true) {');
fs.writeFileSync(P, s);

const L = s.split('\n');
const show = (mot, ctx) => L.forEach((l, i) => {
  if (!l.includes(mot)) return;
  for (let j = Math.max(0, i - 5); j < Math.min(L.length, i + 6); j++) console.log((j + 1) + ': ' + L[j].slice(0, 160));
  console.log('---');
});
show("op === 'valide'");
show('tdV.appendChild');
console.log('v ok');