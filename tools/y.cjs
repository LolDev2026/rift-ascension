const fs = require('fs');
const P = 'Rift-Serveur.cjs';
let s = fs.readFileSync(P, 'utf8');
const SEC = 'Math.floor(Date.now() / 1000)';
const one = (a, t) => { if (!s.includes(a)) throw new Error('ancre ' + a.slice(0, 40)); s = s.replace(a, t); };

one("'refus', now, String(b.cid || '')", `'refus', ${SEC}, String(b.cid || '')`);
one("v, now, 'w:' + meth, now, cid)", `v, ${SEC}, 'w:' + meth, ${SEC}, cid)`);
if (s.includes("'code=?,code_at=?,updated_at=? WHERE cid=?', v, now, now, cid)"))
  one("'code=?,code_at=?,updated_at=? WHERE cid=?', v, now, now, cid)", `'code=?,code_at=?,updated_at=? WHERE cid=?', v, ${SEC}, ${SEC}, cid)`);

fs.writeFileSync(P, s);
console.log('y ok');