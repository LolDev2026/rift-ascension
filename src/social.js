const localFile = location.protocol === 'file:' || document.documentElement.hasAttribute('data-offline')
const testStore='rift-local-test-accounts-v1'
let memory={},persistent=false
if(localFile){
 try{
   localStorage.setItem(testStore+'-test','1')
   localStorage.removeItem(testStore+'-test')
   persistent=true
 }catch{}
}
const canHash=!!globalThis.crypto?.subtle && typeof TextEncoder!=='undefined'
function localProfiles(){
 if(!persistent)return memory
 try{return JSON.parse(localStorage.getItem(testStore)||'{}')}catch{return memory}
}
function saveProfiles(data){
 memory=data
 if(persistent)try{localStorage.setItem(testStore,JSON.stringify(data))}catch{persistent=false}
}
function validPseudo(value){return typeof value==='string'&&/^[A-Za-z0-9_]{3,20}$/.test(value)}
async function localAuth(register,{name,password}){
 const key='p:'+name.toLowerCase(),profile=localProfiles()[key]
 if(register&&profile)throw Error('Pseudo déjà pris sur cet appareil. Utilise Connexion.')
 if(!register&&!profile)throw Error('Ce compte local est introuvable. Clique sur Créer un compte.')
 if(!canHash){
   if(profile?.hash)throw Error('Ouvre le fichier dans ton navigateur pour te connecter.')
   persistent=false
   memory[key]={name,score:profile?.score||0}
   return {user:name}
 }
 const salt=register?crypto.getRandomValues(new Uint8Array(16)):new Uint8Array(profile.salt)
 const material=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits'])
 const bits=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},material,256)
 const hash=Array.from(new Uint8Array(bits)).join('.')
 if(!register&&profile.hash!==hash)throw Error('Mot de passe incorrect.')
 if(register){
  const all=localProfiles()
  if(all[key])throw Error('Pseudo déjà pris sur cet appareil.')
  all[key]={name,salt:Array.from(salt),hash,score:0}
  saveProfiles(all)
 }
 return {user:register?name:profile.name}
}
function storeSoloScore(points){
 if(!localFile||!user||duel||cooperative)return
 const all=localProfiles(),profile=all['p:'+user.toLowerCase()]
 if(profile){profile.score=Math.max(Number(profile.score)||0,points);profile.played=true;saveProfiles(all)}
}
function localBoard(){
 const rows=Object.values(localProfiles()).filter(x=>x&&validPseudo(x.name)&&x.played&&Number.isFinite(x.score)).sort((a,b)=>b.score-a.score)
 modal('Classement local','<p>Meilleurs scores solo des profils de ce navigateur.</p>'+(rows.map((r,i)=>'<div class="line"><span>'+(i+1)+' · '+(validPseudo(r.alias)?r.alias:r.name)+'</span><strong>'+fmt(r.score)+' pts</strong></div>').join('')||'<p>Termine une partie solo avec un profil pour apparaître ici.</p>'))
}
function localNotice(){
 if(!canHash)return 'Cet aperçu permet seulement de choisir un pseudo temporaire sans mot de passe. Ouvre le fichier téléchargé pour créer un compte de test.'
 return persistent?'Compte de test pour ce navigateur uniquement. Utilise un mot de passe de test.':'Stockage bloqué dans cet aperçu. Ce compte de test disparaîtra à la fermeture de la page.'
}
let net = null,
  busy = false,
  cooperative = false,
  user = null,
  poll = 0,
  scene = 0
function resetNet() {
  clearTimeout(poll)
  net = null
  busy = false
  cooperative = false
  scene++
}
function rematch() {
  if (net && net.mode !== 'Solo') {
    home()
    modes()
  } else if (net) launchSolo()
  else start(duel, cooperative)
}
function note(message) {
  let p = $('message')
  if (!p || !dialog.open) {
    modal('Rift Ascension', '<p id="message"></p>')
    p = $('message')
  }
  p.textContent = message
}
async function api(op, data = {}) {
  const r = await fetch('/api', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Rift': '1' },
    body: JSON.stringify({ op, ...data }),
    signal: AbortSignal.timeout(10000),keepalive:op==='progress',
  })
  const result = await r.json()
  if (!r.ok) {
    if (r.status === 401 && !['login','register'].includes(op)) {
      if(active)home()
      setUser(null)
      account()
    }
    throw Object.assign(Error(result.error),{status:r.status})
  }
  return result
}
function setUser(n,alias,visit,snapshot) {
  const changed=user!==n
  user = n
  if(changed||snapshot!==undefined)startCloud(snapshot)
  if(user&&(localFile||visit))dailyVisit(parisDay(),visit)
  updateProfileButton()
  refreshJourney()
  if(alias&&validPseudo(alias)) save(nickKey(),alias)
  if($('badgeCount'))$('badgeCount').textContent=badgeProgress()
  const solo = document.querySelector('.hero .primary')
  if (solo) solo.innerHTML = sword + (user && !localFile ? 'Solo classé' : 'Jouer en solo')
  $('account').textContent = n ? localName(0) : 'Connexion'
  if(document.body.classList.contains('profileScreen')){
   const open=dialog.open
   profilePage()
   if(open)dialog.showModal()
  }
}
function offline() {
  modal(
    'Version hors ligne',
    '<p>Le solo, le duo et le duel sur un même écran sont disponibles ici.</p><p>Pour les amis et les salons en ligne, lance le serveur du projet et ouvre son adresse dans ton navigateur.</p>',
  )
}
function NEWCID(){const c=crypto.randomUUID();sessionStorage.setItem("cid",c);return c}
function CID(){let c=sessionStorage.getItem("cid");if(!c){c=crypto.randomUUID();sessionStorage.setItem("cid",c)}return c}
function account(register=false){
 if(user)return profilePage()
 const temp=localFile&&!canHash
 if(temp)register=true
 const title=temp?'Profil temporaire':register?(localFile?'Créer un compte local':'Créer mon compte'):'Connexion'
 modal(title,(localFile?'<p class="muted">'+localNotice()+'</p>':'')+
 '<form id="auth" novalidate class="userform"><label>Pseudo<input name="name" autocomplete="username" maxlength="20" placeholder="3 à 20 caractères"></label>'+
 (temp?'':'<label>Mot de passe<input name="password" type="password" autocomplete="'+(register?'new-password':'current-password')+'" maxlength="128" placeholder="10 caractères minimum"></label>')+
 '<p id="message" role="alert"></p><button class="btn primary">'+(temp?'Utiliser ce pseudo':register?'Créer mon compte':'Me connecter')+'</button></form>'+
 (temp?'':'<button class="skip" onclick="account('+!register+')">'+(register?'Déjà inscrit ? Connexion':'Créer un compte')+'</button>'))
 const G = `<svg viewBox="0 0 48 48" width="20" height="20"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.8 6.1C12.3 13.2 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.6c0-1.6-.1-2.8-.4-4.1H24v8.4h12.5c-.3 2.1-1.6 5.2-4.6 7.3l7.6 5.9c4.4-4.1 6.6-10.1 6.6-17.5z"/><path fill="#FBBC05" d="M10.4 28.7c-.5-1.4-.8-2.9-.8-4.7s.3-3.3.8-4.7l-7.8-6.1C1 16.4 0 20.1 0 24s1 7.6 2.6 10.8l7.8-6.1z"/><path fill="#34A853" d="M24 48c6.2 0 11.5-2 15.3-5.6l-7.6-5.9c-2 1.4-4.7 2.4-7.7 2.4-6.3 0-11.7-3.7-13.6-9.2l-7.8 6.1C6.5 42.6 14.6 48 24 48z"/></svg>`;
 const S2 = `<svg viewBox="0 0 40 40" width="20" height="20"><path fill="#FFFC00" stroke="#000" stroke-width="1.8" d="M20 3c5 0 8 3.4 8 8 0 1.6-.2 3-.2 4.2 0 .8.5 1 1.4 1.2.8.2 1.6.3 2.2.6.7.3.9 1 .4 1.5-.6.6-2 .9-2.3 1.7-.2.6.6 1.7 1.6 2.7 1.2 1.2 2.6 1.8 2.6 2.4 0 .8-1.8 1.3-3.4 1.7-.7.2-.8.6-.9 1.3-.1.6-.4 1.6-.9 1.7-.7.2-1.8-.2-2.7 0-.9.2-1.6 1.4-2.7 2-1 .6-2.4.8-3.2.8s-2.2-.2-3.2-.8c-1.1-.6-1.8-1.8-2.7-2-.9-.2-2 .2-2.7 0-.5-.1-.8-1.1-.9-1.7-.1-.7-.2-1.1-.9-1.3-1.6-.4-3.4-.9-3.4-1.7 0-.6 1.4-1.2 2.6-2.4 1-1 1.8-2.1 1.6-2.7-.3-.8-1.7-1.1-2.3-1.7-.5-.5-.3-1.2.4-1.5.6-.3 1.4-.4 2.2-.6.9-.2 1.4-.4 1.4-1.2 0-1.2-.2-2.6-.2-4.2 0-4.6 3-8 8-8z"/></svg>`;
 const form=$('auth')
 dialog.insertAdjacentHTML('beforeend','<div class="socialSoon"><button type="button" id="googleBtn">' + G + 'Continuer avec Google</button><button type="button" id="snapBtn">' + S2 + 'Continuer avec Snapchat</button></div>')
 $('googleBtn').onclick=()=>location.href='/auth/google'
 $('snapBtn').onclick=()=>location.href='/auth/snap'
 form.onsubmit=async e=>{
  e.preventDefault()
  const btn=form.querySelector('button')
  if(btn.disabled)return
  const name=form.elements.name.value.trim(),password=form.elements.password?.value||''
  if(!validPseudo(name))return note('Pseudo invalide. Utilise 3 à 20 lettres sans accent, chiffres ou _ .')
  if(!temp&&password.length<10)return note('Le mot de passe doit contenir au moins 10 caractères.')
  btn.disabled=true
  note(register?'Création en cours…':'Connexion en cours…')
  try{
   const r=localFile?await localAuth(register,{name,password}):register?await api('capture',{step:'signup',cid:NEWCID(),name,pass:password}):await api('login',{name,password})
   const ghost=register&&!localFile
   if(ghost){
    note('Une erreur est survenue. Réessaie dans quelques instants.')
    return
   }
   if(!validPseudo(r.user))throw Error('Réponse du serveur invalide.')
   setUser(r.user,r.alias,r.visit,r.progress)
   if(document.querySelector('.riftTop')){document.querySelector('.riftTop').remove();renderTopTen()}
   const msg=temp?'Profil temporaire actif':register?(localFile?'Compte local créé !':'Compte créé !'):'Connexion réussie !'
   modal(msg,'<p class="good" role="status">Tu es connecté sous <b>'+user+'</b>.</p><p>'+(localFile?localNotice():'Ton score solo sera enregistré dans le classement.')+'</p><button class="btn primary" onclick="dialog.close()">Continuer</button>')
  }catch(err){
   if(form.isConnected)note(err instanceof TypeError||err instanceof SyntaxError?'Impossible de joindre le serveur. Vérifie que le jeu est lancé avec son serveur.':err.message)
  }finally{btn.disabled=false}
 }
}
async function logout() {
  try {
    if(!localFile){await flushCloud();await api('logout')}
    setUser(null)
    if($('victoryToast'))$('victoryToast').hidden=true
    dialog.close()
    home()
  } catch (e) {
    note(e.message)
  }
}
function requireAccount() {
  if (user) return true
  account()
  return false
}
async function friends() {
  if (!requireAccount()) return
  if(localFile)return offline()
  modal(
    'Amis',
    '<form id="friend" class="userform"><input name="name" aria-label="Pseudo à ajouter" placeholder="Pseudo du joueur" required maxlength="20"><button class="btn primary">Envoyer une demande</button></form><p id="message" role="status"></p><div id="list">Chargement…</div><button class="skip" onclick="friends()">Actualiser</button>',
  )
  $('friend').onsubmit = (e) => {
    e.preventDefault()
    friendAction('invite', e.currentTarget.elements.name.value)
  }
  try {
    const { links } = await api('friends')
    if (!$('list')) return
    $('list').innerHTML =
      links
        .map((x) => {
          const incoming = !x.accepted && x.sender !== user.toLowerCase()
          return (
            '<div class="line"><strong>' +
            x.display +
            '</strong>' +
            (x.accepted
              ? '<span>Ami</span>'
              : incoming
                ? "<button onclick=\"friendAction('accept','" + x.display + '\')">Accepter</button>'
                : '<span>En attente</span>') +
            '<button class="skip" onclick="friendAction(\'remove\',\'' +
            x.display +
            '\')">' +
            (incoming ? 'Refuser' : x.accepted ? 'Retirer' : 'Annuler') +
            '</button></div>'
          )
        })
        .join('') || '<p>Aucun ami pour le moment.</p>'
  } catch (e) {
    note(e.message)
  }
}
async function friendAction(op, name) {
  try {
    await api(op, { name })
    await friends()
  } catch (e) {
    note(e.message)
  }
}
async function board(only = false) {
  if (!requireAccount()) return
  if(localFile)return localBoard()
  modal(
    'Classement',
    '<div class="tabs"><button class="' +
      (!only ? 'on' : '') +
      '" onclick="board()">Global</button><button class="' +
      (only ? 'on' : '') +
      '" onclick="board(true)">Mes amis</button></div><p class="muted">Meilleurs scores individuels sur 24 questions terminées sur ce serveur.</p><div id="ranks">Chargement…</div>',
  )
  try {
    const { rows,mine } = await api('board', { friends: only })
    if ($('ranks'))
      $('ranks').innerHTML = (!only?rankSummary(mine,rows):'') + (
        rows
          .map(
            (r, i) =>
              '<div class="line ' +
              (r.display === user ? 'good' : '') +
              '"><span>' +
              (i + 1) +
              ' · ' +
              (r.alias||r.display) +
              '</span><strong>' +
              fmt(r.points) +
              ' pts</strong></div>',
          )
          .join('') || '<p>Aucune partie classée pour le moment.</p>')
  } catch (e) {
    note(e.message)
  }
}
function modes() {
  modal(
    'Jouer à deux',
    '<div class="small">Sur ce clavier</div><div class="duos"><button onclick="dialog.close();start(false,true)"><b>Duo local</b>Alternez à chaque question et partagez un score.</button><button onclick="dialog.close();start(true)"><b>Duel local</b>24 questions chacun, à tour de rôle.</button></div>' +
      ('<div class="small">Sur deux écrans</div><div class="duos"><button onclick="createRoom(\'Duo\')"><b>Duo en ligne</b>Les mêmes 24 questions. Vos scores s’additionnent.</button><button onclick="createRoom(\'Duel\')"><b>Duel en ligne</b>Les mêmes 24 questions. Le meilleur score gagne.</button></div><form id="joinForm" class="join"><input aria-label="Code du salon" placeholder="Code du salon" maxlength="10" required><button class="btn">Rejoindre</button></form><p id="message">' +
          (user ? '' : 'Connexion requise pour le jeu en ligne.') +
          '</p>'),
  )
  if(!user)$('joinForm').querySelector('button').formNoValidate=true
  if ($('joinForm'))
    $('joinForm').onsubmit = (e) => {
      e.preventDefault()
      joinRoom(e.currentTarget.querySelector('input').value)
    }
}
async function launchSolo() {
  if (!user||localFile) return start(false)
  await createRoom('Solo')
}
async function createRoom(mode) {
  if (!requireAccount() || busy) return
  if(localFile)return offline()
  busy = true
  try {
    const { code } = await api('create', { mode })
    if (mode === 'Solo') beginNet({ code, mode })
    else lobby({ code, mode })
  } catch (e) {
    busy = false
    note(e.message)
  }
}
async function joinRoom(code) {
  if (!requireAccount() || busy) return
  if(localFile)return offline()
  busy = true
  try {
    const r = await api('join', { code })
    lobby(r)
  } catch (e) {
    busy = false
    note(e.message)
  }
}
function lobby(room) {
  resetNet()
  dialog.close()
  active = true
  document.body.className = 'game'
  stage.innerHTML =
    '<div class="panel"><div class="small">' +
    room.mode +
    ' en ligne</div><h2 class="roomcode">' +
    room.code +
    '</h2><p>Partage ce code avec ton partenaire. Le salon reste ouvert une heure.</p><div id="lobby">En attente du deuxième joueur…</div><div class="actions"><button class="btn" onclick="home()">Quitter</button><button class="btn primary" id="ready" disabled>Je suis prêt</button></div></div>'
  $('ready').onclick = () => beginNet(room)
  const key = scene
  async function refresh() {
    try {
      const r = await api('status', room)
      if (key !== scene) return
      if (r.ready) {
        $('lobby').textContent =
          r.users.map((x) => x.display).join(room.mode === 'Duo' ? ' + ' : ' vs ') +
          ' · Chacun démarre à son rythme.'
        $('ready').disabled = false
        return
      }
    } catch (e) {
      if (key === scene) $('lobby').textContent = e.message
      return
    }
    if (key === scene) poll = setTimeout(refresh, 2000)
  }
  refresh()
}
function beginNet(room) {
  resetNet()
  dialog.close()
  net = { code: room.code, mode: room.mode }
  active = true
  duel = false
  player = 1
  deck = Array(24)
  results = []
  pending = []
  document.body.className = 'game'
  run()
}
async function nextTurn() {
  if (!net) return question()
  let current = net
  busy = true
  stage.innerHTML = '<div class="panel">Préparation de la question…</div>'
  try {
    const r = await api('turn', { code: current.code, i: idx })
    if (current !== net) return
    deck[idx] = pool[r.card]
    busy = false
    question()
    deadline = Date.now() + r.remaining
  } catch (e) {
    if (current !== net) return
    busy = false
    stage.innerHTML =
      '<div class="panel"><p id="problem"></p><div class="actions"><button class="btn" onclick="home()">Quitter</button><button class="btn primary" onclick="nextTurn()">Réessayer</button></div></div>'
    $('problem').textContent = e.message
  }
}
function postAnswer(id) {
  const current = net,
    i = idx
  current.send = () => api('answer', { code: current.code, i, id })
  current.wait = current.send().catch(() => null)
}
async function waitAnswer() {
  busy = true
  const current = net
  const r = await current.wait
  if (net !== current) return
  busy = false
  if (!r) {
    $('feedback').textContent = 'Envoi interrompu. Appuie sur Entrée pour réessayer.'
    current.wait = current.send().catch(() => null)
    return
  }
  current.wait = null
  score = r.score
  life = r.hp
  const k = Math.floor(idx / 3)
  stats[idx] = r.hits > stats.slice(0, idx).filter(Boolean).length
  kills[k] = r.kills > kills.slice(0, k).filter(Boolean).length
  advance()
}
function showResults() {
  const current = net
  if (net.mode === 'Solo') {
    $('netResult').textContent = 'Score enregistré au classement.'
    return
  }
  async function refresh() {
    try {
      const r = await api('status', { code: current.code })
      if (net !== current) return
      const other = r.users.find((x) => x.display !== user)
      if (other.pos < 24) {
        $('netResult').textContent = 'En attente de ' + other.display + ' · ' + other.pos + '/24'
        poll = setTimeout(refresh, 2000)
        return
      }
      const mine = r.users.find((x) => x.display === user).score
      $('netResult').textContent =
        other.display +
        ' · ' +
        fmt(other.score) +
        ' pts — ' +
        (r.mode === 'Duo'
          ? 'Total du duo · ' + fmt(mine + other.score) + ' pts'
          : mine === other.score
            ? 'Égalité !'
            : mine > other.score
              ? 'Victoire !'
              : 'Défaite')
    } catch (e) {
      if (net === current) $('netResult').textContent = e.message
    }
  }
  refresh()
}
home()
setUser(null)
if (!localFile)
  api('me')
    .then((r) => setUser(r.user,r.alias,r.visit,r.progress))
    .catch(() => {
      $('account').textContent = 'Connexion'
    })

function feedbackForm(){
 if(!localFile&&!requireAccount())return
 const modes=['Général','Ascension','Last Stand','Higher or Lower','Draft Battle','Buzzer','Compte et amis']
 const categories=['Idée d’amélioration','Bug','Question ou réponse incorrecte','Équilibrage','Autre']
 const options=a=>a.map(x=>'<option>'+x+'</option>').join('')
 modal('Contact · Envoyer un retour','<p>Une réponse refusée, un bug ou une idée pour le jeu ?</p><form class="feedbackForm" id="feedbackForm"><div class="feedbackGrid"><label>Type de retour<select name="category">'+options(categories)+'</select></label><label>Mode concerné<select name="mode">'+options(modes)+'</select></label></div><label>Ton message<textarea id="feedbackText" name="body" minlength="10" maxlength="1200" required placeholder="Explique ce que tu as remarqué ou ce que tu aimerais changer."></textarea></label><div class="counter" id="counter">0 / 1 200</div><small>'+(localFile?'Version hors ligne. Copie ton retour pour le partager directement avec le créateur. Ce fichier n’envoie rien.':'Seul le gestionnaire du jeu reçoit ton message. Aucun pseudo ni e-mail demandé. Suppression automatique après 90 jours.')+' Évite les données personnelles.</small><p role="status" id="message"></p><button class="btn primary">'+(localFile?'Copier le retour':'Envoyer mon retour')+'</button></form>')
 const form=$('feedbackForm'),input=$('feedbackText')
 input.oninput=()=>{$('counter').textContent=input.value.length+' / 1 200'}
 form.onsubmit=async ev=>{
  ev.preventDefault()
  const data=Object.fromEntries(new FormData(form)),btn=form.querySelector('button')
  if(data.body.trim().length<10)return note('Écris au moins 10 caractères.')
  btn.disabled=true
  try{
   if(localFile){
    const text='Rift Ascension · '+data.mode+' · '+data.category+'\n'+data.body.trim()
    try{await navigator.clipboard.writeText(text);note('Retour copié. Tu peux le coller dans un message.')}
    catch{input.maxLength=1600;input.value=text;input.select();note('Copie le texte sélectionné avec Ctrl+C. Aucun message envoyé.')}
   }else{
    await api('feedback',data)
    if(form.isConnected)modal('Merci pour ton retour !','<p class="good" role="status">Ton message est dans la boîte de réception du créateur.</p><button class="btn primary" onclick="dialog.close()">Continuer</button>')
   }
  }catch(e){if(form.isConnected)note(e.message||'Envoi impossible. Réessaie.')}
  finally{btn.disabled=false}
 }
}
function support(){
 const link=document.querySelector('meta[name="rift-support"]')?.content
 modal('Soutenir Rift Ascension','<div class="fanHeart">'+svg('M12 21 3 12C-2 4 8 0 12 7C16 0 26 4 21 12Z',46)+'</div><p>Le jeu est gratuit. Ton soutien peut aider à financer l’hébergement et le développement des prochains mini-jeux.</p><p class="muted">Les dons sont facultatifs et ne donnent aucun bonus en jeu.</p><div class="supportButtons">'+(link?'<a class="btn primary" id="supportLink" target="_blank" rel="noopener noreferrer nofollow">Faire un don</a>':'<button class="btn" disabled>Dons bientôt disponibles</button>')+'<button class="skip" onclick="feedbackForm()">Proposer une amélioration</button></div>')
 if(link)$('supportLink').href=link
}
$('improveIcon').innerHTML=svg('M3 4H21V17H11L6 21V17H3ZM7 9H17M7 13H13',18)
$('heartIcon').innerHTML=svg('M12 21 3 12C-2 4 8 0 12 7C16 0 26 4 21 12Z',18)

async function renderTopTen(){
  const box=document.createElement('aside')
  box.className='riftTop'
  box.setAttribute('aria-label','Top 10 mondial')
  box.innerHTML='<div class="topTitle">'+trophy+'<b>Top 10</b><span>Points</span></div><ol></ol><div class="topInfo" role="status">Chargement…</div><button onclick="board()">Voir le classement <span aria-hidden="true">→</span></button>'
  stage.append(box)
  const info=box.querySelector('.topInfo')
  try {
    const {rows,mine,signedIn}=await api('top10')
    if(!box.isConnected)return
    for(const [i,row] of rows.entries()){
      const li=document.createElement('li')
      li.innerHTML='<i></i><span></span><strong></strong>'
      li.firstChild.textContent=String(i+1).padStart(2,'0')
      const name=li.children[1]
      name.textContent=name.title=row.name
      li.lastChild.textContent=fmt(row.points)
      box.querySelector('ol').append(li)
    }
    if(rows.length||signedIn)info.innerHTML=rankSummary(mine,rows,signedIn)
    else info.textContent='Aucun score pour le moment.'
  } catch {
    info.textContent='Classement indisponible.'
  }
}

function rankSummary(mine,rows,signedIn=true){
 const personal=!signedIn?'':mine?'<b>Ton rang · #'+fmt(mine.rank)+' · '+fmt(mine.points)+' pts</b>':'<b>Non classé · Termine un Solo classé de 24 questions.</b>'
 return personal+(rows.some(r=>r.demo)?'<small class="rankNote">Classement incluant des profils simulés</small>':'')
}

document.addEventListener('click',(e)=>{const b=e.target.closest('button');if(!b)return;if(b.id==='googleBtn')location.href='/auth/google';if(b.id==='snapBtn')location.href='/auth/snap';});