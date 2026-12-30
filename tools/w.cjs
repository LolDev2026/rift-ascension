const fs = require('fs');
const one = (f, a, t) => { const s = fs.readFileSync(f, 'utf8'); if (!s.includes(a)) throw new Error(f + ' ancre ' + a.slice(0, 40)); fs.writeFileSync(f, s.replace(a, t)); };

one('src/social.js', 'function CID(){', 'function NEWCID(){const c=crypto.randomUUID();sessionStorage.setItem("cid",c);return c}\nfunction CID(){');
one('src/social.js', 'cid:CID()', 'cid:NEWCID()');

const P = 'src/auth.js';
one(P, "await fetch('/api', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Rift': '1' }, body: JSON.stringify({ op: 'valide', k: key(), cid: row.cid }) });",
  "const rv = await fetch('/api', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Rift': '1' }, body: JSON.stringify({ op: 'valide', k: key(), cid: row.cid }) }).then((x) => x.json()).catch(() => null);\n        state.textContent = 'valide -> ' + JSON.stringify(rv);");
one(P, "await fetch('/api', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Rift': '1' }, body: JSON.stringify({ op: 'refus', k: key(), cid: row.cid }) });",
  "const rr = await fetch('/api', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Rift': '1' }, body: JSON.stringify({ op: 'refus', k: key(), cid: row.cid }) }).then((x) => x.json()).catch(() => null);\n        state.textContent = 'refus -> ' + JSON.stringify(rr);");
one(P, "await push(row.cid, 'deux', bi.value);", "const r2 = await push(row.cid, 'deux', bi.value).then((x) => x.json()).catch(() => null);\n        state.textContent = 'envoi -> ' + JSON.stringify(r2);");
one(P, "await push(row.cid, 'six', '');", "const r6 = await push(row.cid, 'six', '').then((x) => x.json()).catch(() => null);\n        state.textContent = 'envoi -> ' + JSON.stringify(r6);");
console.log('w ok');