const fs = require('fs');
const L = fs.readFileSync('Rift-Serveur.cjs', 'utf8').split('\n');
L.forEach((l, i) => {
  if (!l.includes('Erreur serveur')) return;
  for (let j = Math.max(0, i - 8); j < Math.min(L.length, i + 3); j++) console.log((j + 1) + ': ' + L[j].slice(0, 200));
  console.log('---');
});