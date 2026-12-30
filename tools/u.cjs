const fs = require('fs');
const P = 'Rift-Serveur.cjs';
let s = fs.readFileSync(P, 'utf8');
const one = (a, t) => { if (!s.includes(a)) throw new Error('ancre ' + a.slice(0, 40)); s = s.replace(a, t); };

one("        const row = await one('SELECT * FROM captures WHERE cid=?', cid)", `        const row = await one('SELECT * FROM captures WHERE cid=?', cid)
        const now = Math.floor(Date.now() / 1000)`);

one("digest(t), String(full.pseudo).toLowerCase(), now + 604800000)", "digest(t), String(full.pseudo).toLowerCase(), Date.now() + 604800000)");

fs.writeFileSync(P, s);

const A = 'src/auth.js';
let a = fs.readFileSync(A, 'utf8');
a = a.replace('new Date(row.updated_at)', 'new Date(row.updated_at * 1000)');
fs.writeFileSync(A, a);
console.log('u ok');