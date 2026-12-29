let arc=null,toastClock
const arcModes=[
 ['Last Stand','Solo','Trois vies. Tiens le plus longtemps possible.','Tu as 20 secondes au départ. Toutes les 3 bonnes réponses, tu perds 2 secondes de réflexion, jusqu’à 6 secondes. Tu peux te corriger. Passer ou laisser le temps filer coûte une vie.','#ff957e'],
 ['Higher or Lower','Solo','Compare les stats des champions et enchaîne les bonnes réponses.','Compare la valeur de droite à celle de gauche. Les statistiques sont celles de base de Riot, sans objet ni rune. Les skins excluent les chromas. Utilise ↑ ou ↓, puis Entrée. La première erreur termine la série.','#72ebdf'],
 ['Draft Battle','2 joueurs · local','Choisissez à tour de rôle. Une réponse prise devient indisponible.','5 manches de 4 choix. Chacun a 15 secondes par choix. Une réponse rare vaut plus de points. Les deux joueurs alternent et celui qui commence change à chaque manche. Les doublons sont bloqués, même en anglais. Appuyez sur Entrée pour passer la main.','#c5a5ff'],
 ['Buzzer','2 joueurs · local','Sois le premier à prendre la main et à trouver la réponse.','9 questions. Joueur 1 utilise A et joueur 2 utilise L. Vous avez 12 secondes pour buzzer et 6 secondes pour répondre. Si tu échoues, ton adversaire a 6 secondes pour voler le point. Un point par question. Sur mobile, touche ton côté de l’écran.','#ffcf71']
]
const icons=[
'M12 2 21 6 20 14Q18 19 12 22Q6 19 4 14L3 6ZM12 17 7 11Q7 6 12 9Q17 6 17 11Z',
'M2 11 7 5 12 11M7 5V20M12 13 17 19 22 13M17 19V4',
'M3 7 6 4 10 5M3 7 6 20 11 19M21 7 18 4 14 5M21 7 18 20 13 19M8 3H16V19H8ZM12 7 14 11 12 15 10 11Z',
'M14 2 4 14 11 13 9 22 20 9 13 10Z M3 5 5 7M21 18 19 16']
const arcIcon=(i,n=36)=>svg(icons[i],n)
const achievements={
 ascent:['Premier sommet','Terminer une ascension.',-1],
 clean:['Chasseur de dragons','Vaincre les 8 monstres en une partie.',-1],
 perfect:['Sans faute','Réussir les 24 questions de l’ascension.',-1],
 stand:['Encore debout','Trouver 5 réponses dans Last Stand.',0],
 last:['Sur le fil','Trouver une réponse avec une seule vie.',0],
 iron:['Inébranlable','Atteindre 20 bonnes réponses en survie.',0],
 eye:['Au premier coup d’œil','Réussir 3 comparaisons de suite.',1],
 study:['Analyste','Réussir 10 comparaisons de suite.',1],
 instinct:['Sixième sens','Réussir 20 comparaisons de suite.',1],
 draft:['Choix de maître','Compléter 4 choix dans une seule manche.',2],
 rare:['Perle rare','Marquer 50 points ou plus en un choix.',2],
 pact:['Duo de choc','Réussir les 20 choix d’une draft.',2],
 buzz:['Éclair','Buzzer en moins d’une seconde et marquer.',3],
 steal:['Contre-attaque','Voler un point après un échec adverse.',3],
 sweep:['Mainmise','Gagner les 9 points du Buzzer.',3],
 all:['Touche-à-tout','Terminer les quatre mini-jeux.',-1]
}
achievements.flame=['Feu de la Faille','Se connecter plusieurs jours de suite.',-1]
const stages={
 ascent:[1,3,10],clean:[1,3,10],perfect:[1,3,10],stand:[5,10,15],iron:[20,30,50],
 last:[1,5,20],eye:[3,5,7],study:[10,12,15],instinct:[20,30,50],
 draft:[1,5,20],rare:[1,5,20],pact:[1,3,10],buzz:[1,5,20],steal:[1,5,20],
 sweep:[1,3,10],all:[1,3,10],flame:[3,7,30]
}
const captions={
 ascent:'Ascensions terminées',clean:'Ascensions avec 8 monstres vaincus',perfect:'Ascensions à 24/24',
 stand:'Bonnes réponses en une survie',iron:'Bonnes réponses en une survie',last:'Bonnes réponses avec une seule vie',
 eye:'Comparaisons justes de suite',study:'Comparaisons justes de suite',instinct:'Comparaisons justes de suite',
 draft:'Manches à 4 choix réussis',rare:'Choix à 50 points ou plus',pact:'Drafts à 20 choix réussis',
 buzz:'Points marqués en buzzant en moins de 1 s',steal:'Points volés au Buzzer',sweep:'Victoires à 9/9 au Buzzer',
 all:'Parties terminées dans chacun des 4 mini-jeux',flame:'Record de jours de connexion consécutifs'
}
const roman=['','I','II','III']
const profiles=new Map()
function trophyKey(){return 'arcadeV1:'+(user?'player:'+user.toLowerCase():'guest')}
function trophies(){
 const key=trophyKey()
 if(!profiles.has(key)){
  const p=read(key,{badges:{},records:[0,0,0,0],plays:[0,0,0,0]})
  p.values??={}
  p.summary??={climbs:0,hits:0,kills:0,best:0,online:0,wins:0,lastRuns:[]}
  for(const id of Object.keys(stages))if(p.badges[id]&&!p.values[id])p.values[id]=stages[id][0]
  for(const id of ['stand','iron','eye','study','instinct','all']){
   const n=id==='all'?Math.min(...p.plays):p.records[achievements[id][2]]
   p.values[id]=Math.max(n,p.values[id]||0)
  }
  profiles.set(key,p)
 }
 const player=profiles.get(key)
 player.xp??=0
 player.title??=''
 return player
}
function keepTrophies(){save(trophyKey(),trophies());queueCloud()}
function tier(id){return stages[id].filter(n=>(trophies().values[id]||0)>=n).length}
function medalsTotal(){return Object.keys(stages).reduce((n,k)=>n+tier(k),0)}
function badgeProgress(){return medalsTotal()+' / '+Object.keys(stages).length*3}
function award(id,condition,recordValue){
 if(!condition)return
 const p=trophies(),old=tier(id)
 p.values[id]=recordValue===undefined?(p.values[id]||0)+1:Math.max(p.values[id]||0,recordValue)
 const level=tier(id)
 if(level>old){
  p.badges[id]=new Date().toLocaleDateString('fr-FR')
  if(arc)arc.gained.push(id)
  let toast=$('victoryToast')
  if(!toast){toast=document.createElement('div');toast.id='victoryToast';toast.setAttribute('role','status');document.body.append(toast)}
  toast.innerHTML=trophy+'<span>Succès · Palier '+roman[level]+'<b>'+achievements[id][0]+'</b></span>'
  toast.hidden=false
  clearTimeout(toastClock);toastClock=setTimeout(()=>toast.hidden=true,2800)
  if($('badgeCount'))$('badgeCount').textContent=badgeProgress()
 }
 keepTrophies()
}
function badgeRow(id){
 const [label,,m]=achievements[id],n=tier(id),value=trophies().values[id]||0
 const goal=stages[id][Math.min(n,2)],pct=Math.min(100,value/goal*100)
 return '<div class="medal '+(n?'earned':'')+'">'+(id==='flame'?flameArt():m<0?trophy:arcIcon(m,24))+'<div class="medalText"><b>'+label+'</b><small>'+captions[id]+'</small><div class="rankSteps">'+stages[id].map((x,i)=>'<span class="'+(n>i?'wonTier':'')+'">'+roman[i+1]+' · '+x+'</span>').join('')+'</div><div class="rankLine"><i style="width:'+pct+'%"></i></div></div><strong>'+(n===3?'MAX':value+' / '+goal)+'</strong></div>'
}
function gallery(){
 modal('Succès · '+badgeProgress(),'<p class="muted">Bronze, argent et or · '+Object.keys(stages).length+' défis</p><div class="medals">'+['flame',...Object.keys(stages).filter(k=>k!=='flame')].map(badgeRow).join('')+'</div>')
}
function flameArt(){return '<svg class="fireMark" aria-hidden="true" viewBox="0 0 36 44"><path fill="#fa5523" d="M17 1Q29 9 25 21Q30 18 30 12Q41 35 21 42Q3 45 2 28Q2 21 10 13Q7 24 13 22Q20 16 17 1Z"/><path fill="#ffb02e" d="M21 13Q30 25 25 30L30 26Q31 40 18 42Q5 40 7 26Q11 31 16 24Z"/><path fill="#fff3a7" d="M18 26Q29 38 18 42Q9 39 15 33Z"/><circle cx="7" cy="8" r="1.7" fill="#ffd46a"/><circle cx="28" cy="6" r="1" fill="#ffad39"/></svg>'}
function parisDay(now=new Date()){
 const parts=Object.fromEntries(new Intl.DateTimeFormat('fr-FR',{year:'numeric',month:'numeric',day:'numeric',timeZone:'Europe/Paris'}).formatToParts(now).map(x=>[x.type,x.value]))
 return Date.UTC(+parts.year,+parts.month-1,+parts.day)/86400000
}
function dailyVisit(day=parisDay(),server=null){
 if(!user)return
 const p=trophies(),old=p.visit||{last:0,count:0,record:0,days:0}
 if(server)p.visit=server
 else if(day>old.last){
  const count=day===old.last+1?old.count+1:1
  p.visit={last:day,count,record:Math.max(count,old.record),days:old.days+1}
 }
 if(p.visit)award('flame',true,p.visit.record)
}
function updateProfileButton(){
 const b=$('profileNav')
 b.innerHTML=user?flameArt()+'<span>'+ (trophies().visit?.count||0)+'</span> Profil':'Profil'
 b.title=user?'Ma série de connexion et mon profil':'Mon profil invité'
}
async function refreshVisit(){
 if(!user||document.hidden||trophies().visit?.last===parisDay())return
 const before=user
 if(localFile)dailyVisit()
 else try{const r=await api('me');if(user!==before||r.user!==before)return;dailyVisit(parisDay(),r.visit)}catch{return}
 updateProfileButton()
 if(document.body.classList.contains('profileScreen'))profilePage()
}
document.addEventListener('visibilitychange',refreshVisit)
setInterval(refreshVisit,60000)
function recordPlay(label,points,miniDuel=false,won=false){
 const p=trophies(),s=p.summary
 if(miniDuel){s.online++;if(won)s.wins++}
 s.lastRuns.unshift({label,points,date:new Date().toLocaleDateString('fr-FR')})
 s.lastRuns=s.lastRuns.slice(0,6);keepTrophies()
}
function recordAscent(r){
 const s=trophies().summary
 s.climbs++;s.hits+=r.hits;s.kills+=r.k;s.best=Math.max(s.best,r.score)
 recordPlay('Ascension',r.score)
 award('ascent',true);award('clean',r.k===8);award('perfect',r.hits===24)
 return progressCash({climb:r})
}
function profilePage(){
 if(active)return
 resetArcade();resetNet();dialog.close()
 document.body.className='profileScreen';document.querySelector('footer').hidden=true
 const p=trophies(),s=p.summary,v=p.visit||{count:0,record:0,days:0},title=user?localName(0):'Invité'
 const ids=Object.keys(stages),badges=ids.filter(id=>tier(id)>0).length
 const games=s.climbs+p.plays.reduce((sum,n)=>sum+n,0)+s.online
 const stat=(l,value)=>'<div><strong>'+value+'</strong><span>'+l+'</span></div>'
 const flameCount=v.count+' jour'+(v.count>1?'s':'')
 const recent=s.lastRuns.map(r=>'<div class="statRow"><span>'+r.date+'</span><span>'+(arcModes.flatMap(m=>[m[0],m[0]+' · Duel']).includes(r.label)?r.label:'Ascension')+'</span><b>'+fmt(r.points)+'</b></div>').join('')
 stage.innerHTML='<section class="playerPage"><div class="profileTop"><div class="profileMonogram">'+title.slice(0,2).toUpperCase()+'</div><div class="playerName"><div class="label">Mon profil</div><h2>'+title+'</h2><small id="accountName"></small></div><div class="profileNav"><button class="skip" onclick="home()">Accueil</button><button class="skip" onclick="settings()">Paramètres</button>'+(user?'<button class="exitBtn" id="logout" onclick="logout()">Déconnexion</button>':'<button class="exitBtn" onclick="account()">Connexion</button>')+'</div></div>'+
 '<div class="playerGrid"><section class="cardStat streakCard"><div class="streakBig">'+flameArt()+'<div><div class="label">Série de connexion</div><h3>'+flameCount+'</h3></div></div><p>'+(user?'Record · '+v.record+' j &nbsp; / &nbsp; Total · '+v.days+' j':'Connecte-toi pour allumer ta flamme.')+'</p><small>Un jour par date de Paris. Une journée manquée remet la série à zéro.</small></section>'+
 '<button class="cardStat collectionStat" onclick="gallery()"><span class="label">Collection de succès</span><strong>'+badges+' / '+ids.length+'</strong><span>'+badgeProgress()+' paliers · '+ids.filter(id=>tier(id)===3).length+' en or</span><div class="rankLine"><i style="width:'+100*medalsTotal()/(ids.length*3)+'%"></i></div><span class="seeAll">Voir les paliers</span></button></div>'+
 '<section class="statShelf">'+stat('Parties',fmt(games))+stat('Ascensions',s.climbs)+stat('Record Ascension',s.climbs?fmt(s.best):'—')+stat('Monstres vaincus',s.kills)+stat('Réussite en ascension',s.climbs?Math.round(s.hits/(s.climbs*24)*100)+' %':'—')+stat('Duels mini-jeux gagnés',s.wins+' / '+s.online)+'</section>'+
 '<div class="playerGrid"><section class="cardStat"><h3>Mini-jeux locaux</h3><div class="statRow"><span>Mode</span><span>Parties</span><span>Record</span></div>'+arcModes.map((m,i)=>'<div class="statRow"><span>'+m[0]+'</span><span>'+p.plays[i]+'</span><b>'+(p.plays[i]?fmt(p.records[i]):'—')+'</b></div>').join('')+'</section><section class="cardStat"><h3>Dernières parties</h3>'+(recent||'<p>Termine une partie pour voir ton premier résultat.</p>')+'</section></div><p class="profileNote">Statistiques et succès enregistrés sur cet appareil. Sur un même clavier, les mini-jeux affichent le meilleur score des deux joueurs.</p></section>'
 drawJourney()
 $('accountName').textContent=user?'@'+user:'Progression locale'
}
function resetArcade(){stopRemote();arc=null;clearInterval(timer);document.body.classList.remove('arcading');document.querySelector('footer').hidden=false}
function arcadeHub(){
 home()
 document.body.className='arcading'
 document.querySelector('footer').hidden=true
 const p=trophies()
 stage.innerHTML='<section class="hub"><div class="small">Rift Ascension</div><h2>Mini-jeux</h2><div class="choices">'+arcModes.map(([name,who,tag,how,c],m)=>'<button class="modeCard" style="--accent:'+c+'" onclick="arcadeRules('+m+')"><small>'+who+'</small><span class="seal">'+arcIcon(m,48)+'</span><b>'+name+'</b><span>'+tag+'</span><strong>'+(p.plays[m]?'Record · '+p.records[m]+(m===2?' pts':m===3?' / 9':''):'Découvrir')+'</strong></button>').join('')+'</div><div class="hubNav"><button class="btn" onclick="roomMenu(1)">Duel en ligne</button><button onclick="home()">Accueil</button><button onclick="gallery()">'+trophy+' Succès · '+badgeProgress()+'</button></div></section>'
}
function arcadeRules(m,playing=false){
 const [name,who,tag,how,c]=arcModes[m]
 modal(name,'<div class="arcRules" style="--accent:'+c+'">'+arcIcon(m,40)+'<b>'+who+'</b></div><p>'+how+'</p><p class="muted">'+(m>1?'Record local du meilleur joueur sur ce clavier. ':'')+(playing?'Le chrono continue pendant la lecture.':'Les succès et records restent sur cet appareil.')+'</p>'+(playing?'':'<div class="modeButtons"><button class="btn primary" onclick="beginArc('+m+')">Jouer ici</button><button class="btn" onclick="roomMenu('+m+')">Duel en ligne</button></div>'))
}
function beginArc(m){
 dialog.close();resetNet();clearInterval(timer)
 active=true;live=false;duel=false;document.body.className='game arcading'
 document.querySelector('footer').hidden=true
 arc={mode:m,phase:'',lives:3,points:[0,0],right:0,gained:[],used:new Map(),turn:0,round:0,seen:new Set(),bag:[],stolen:false}
 deck=draw();idx=0; tone()
 arcTurn()
}
function soloValue(){return arc.right}
function arcTop(subtitle){
 const a=arc,[name,who,tag,how,c]=arcModes[a.mode]
 return '<section class="arena" style="--accent:'+c+'"><div class="arcHead">'+arcIcon(a.mode,38)+'<h2>'+name+'</h2><button class="skip" onclick="leave()">Quitter</button></div><div class="question"><div class="time" id="time"></div><div class="small">'+subtitle+'</div>'
}
function arcScores(){
 const a=arc
 return '<div class="versus">'+[0,1].map(j=>'<div class="side p'+j+' '+(a.who===j?'current':'')+'">'+localName(j)+' <b>'+a.points[j]+'</b></div>').join('')+'</div>'
}
function arcClock(sec,expire){
 clearInterval(timer);deadline=Date.now()+sec*1000
 const tick=()=>{
 const remaining=Math.max(0,deadline-Date.now())
 $('sec').textContent=Math.ceil(remaining/1000)+' s'
 $('time').style.width=100*remaining/(sec*1000)+'%'
 if(!remaining){clearInterval(timer);expire()}
 }
 timer=setInterval(tick,60);tick()
}
function arcTurn(){
 const a=arc
 clearInterval(timer);suggestion=null
 if(a.mode===1)return compareTurn()
 if(a.mode===3)return openBuzz()
 a.stolen=false
 if(a.mode===2){a.who=(a.round+a.turn)%2;idx=a.round}
 askArc()
}
function askArc(){
 const a=arc,q=deck[idx],m=a.mode
 const sec=m===0?Math.max(6,20-2*Math.floor(a.right/3)):m===2?15:6
 a.phase='input';live=true;suggestion=null
 const label=m===0?'Survie · '+a.right+' réussites':m===2?'Manche '+(a.round+1)+'/5 · Choix '+(a.turn+1)+'/4':'Question '+(idx+1)+'/9'
 const past=m===2?'<div class="picks">'+[...a.used.values()].map(v=>'<span class="p'+v.who+'">'+v.name+'</span>').join('')+'</div>':''
 stage.innerHTML=arcTop(label+' · <span id="sec"></span>')+(m===0?'<div class="hearts" aria-label="'+a.lives+' vies">'+'♥'.repeat(a.lives)+'<span>'+'♡'.repeat(3-a.lives)+'</span></div>':arcScores())+
 '<h3 id="title"></h3>'+past+'<div class="actor">'+(m===0?q.group:(a.stolen?'Vol de point · ':'')+localName(a.who)+' à toi !')+'</div>'+
 '<div class="response-row"><div class="field"><input id="answer" aria-label="Réponse" placeholder="Ta réponse en FR ou EN…" maxlength="95" enterkeyhint="done" autocomplete="off" spellcheck="false"></div><button id="validate" class="btn primary">Valider ↵</button></div><div class="notice" aria-live="polite"><span id="error" class="bad"></span><button id="tips" disabled></button><div id="alternatives"></div></div><button class="skip" onclick="finish(true)">'+(m===0?'Passer (−1 vie)':m===2?'Passer ce choix':'Céder la main')+'</button></div></section>'
 $('title').textContent=q.t
 bindInput()
 arcClock(sec,()=>arcadeFinish(true))
}
function arcadeFinish(skip){
 if(!live||arc.phase!=='input')return
 const a=arc,m=a.mode,q=deck[idx]
 const expired=Date.now()>=deadline
 const id=!skip&&!expired&&match($('answer').value,q)
 if(!id&&!skip&&!expired)return retry()
 const key=id&&norm(entries[id][1])
 if(m===2&&id&&a.used.has(key)){
  retry();$('error').textContent='Réponse déjà prise. Essaie un autre nom.';return
 }
 live=false;clearInterval(timer);suggestion=null
 if(m===3&&!id&&!a.stolen){a.who=1-a.who;a.stolen=true;tone(250);askArc();return}
 let title=expired?'Temps écoulé':'Tour passé',detail=''
 if(id){a.right++;title=entries[id][1];tone(720)}else tone(165)
 if(m===0){
  if(!id)a.lives--
  detail=(id?'Bonne réponse · ':'Une vie perdue · ')+a.lives+' vie'+(a.lives===1?'':'s')+' restante'+(a.lives===1?'':'s')
  award('stand',id,a.right);award('iron',id,a.right);award('last',id&&a.lives===1)
 }else if(m===2){
  if(id){
   const pts=damage(q,id)
   a.points[a.who]+=pts;a.used.set(key,{name:entries[id][1],who:a.who})
   detail=localName(a.who)+' · +'+pts+' pts'
   award('rare',pts>=50);award('draft',a.used.size===4);award('pact',a.right===20)
  }else detail='Aucun point pour le joueur '+(a.who+1)
 }else if(id){
  a.points[a.who]++
  detail=localName(a.who)+(a.stolen?' vole le point !':' marque un point !')
  award('buzz',!a.stolen&&a.reaction<1000);award('steal',a.stolen);award('sweep',a.points[a.who]===9)
 }else detail='Aucun point'
 if(!id&&(m!==2||a.turn===3)){
 const example=q.distinct.find(x=>!a.used.has(norm(entries[x][1])))
 if(example)detail+=' · Exemple : '+entries[example][1]
 }
 const end=m===0?!a.lives:m===2?a.round===4&&a.turn===3:idx===8
 const label=m===2&&a.turn<3?'Passer la main':'Continuer'
 arcFeedback(!!id,title,detail,end,label)
}
function arcFeedback(good,title,detail,end,label='Continuer'){
 const a=arc;a.phase='feedback';a.end=end;live=false
 stage.innerHTML=arcTop(a.mode<2?a.right+' bonne'+(a.right===1?' réponse':'s réponses'):'Résultat du tour')+(a.mode>=2?arcScores():'')+
 '<h3 id="verdict" class="'+(good?'good':'bad')+'"></h3><p id="recap"></p><button class="btn primary" id="nextQuestion" onclick="advance()">'+(end?'Résultats':label)+' ↵</button></div></section>'
 if(a.mode===1)$('verdict').insertAdjacentHTML('beforebegin',metricTitle(a.pair[2]));$('verdict').textContent=title;$('recap').textContent=detail
}
function arcadeNext(){
 const a=arc
 if(a.phase!=='feedback')return
 if(a.end)return arcadeEnd()
 if(a.mode===0){
  idx++
  if(idx===deck.length){
   const rest=pool.filter(x=>!a.seen.has(x)&&!deck.includes(x))
   for(const q of deck)a.seen.add(q)
   if(!rest.length){a.seen.clear();deck=draw()}
   else deck=rest.sort(()=>Math.random()-.5)
   idx=0
  }
 }
 if(a.mode===2&&++a.turn===4){a.turn=0;a.round++;a.used.clear()}
 if(a.mode===3)idx++
 arcTurn()
}
function openBuzz(){
 const a=arc
 live=false;a.phase='buzz';a.who=-1;a.stolen=false
 stage.innerHTML=arcTop('Question '+(idx+1)+'/9 · <span id="sec"></span>')+arcScores()+'<h3 id="title"></h3><div class="pads"><button class="pad p0" onclick="buzz(0)"><b>A</b> '+localName(0)+'</button><button class="pad p1" onclick="buzz(1)"><b>L</b> '+localName(1)+'</button></div><p>Appuie sur ta touche ou touche ton camp.</p></div></section>'
 $('title').textContent=deck[idx].t
 a.started=Date.now()
 arcClock(12,()=>{arcFeedback(false,'Personne n’a buzzé','Exemple : '+entries[deck[idx].a[0]][1],idx===8)})
}
function buzz(j){
 if(!arc||arc.phase!=='buzz'||Date.now()>=deadline)return
 arc.reaction=Date.now()-arc.started;arc.who=j;tone(j?660:440);askArc()
}
const metrics=['','PV de base','Armure de base','Vitesse de déplacement','Portée d’attaque','Dégâts d’attaque de base','Vitesse d’attaque de base','Nombre de skins']
function compareTurn(){
 const a=arc
 a.phase='compare';live=false
 if(!a.bag.length)a.bag=[1,2,3,4,5,6,7]
 const m=a.bag.splice(Math.floor(Math.random()*a.bag.length),1)[0]
 let x,y,key
 do{
 x=pick(roster);y=pick(roster);key=m+':'+[x[0],y[0]].sort().join(':')
 }while(x[m]===y[m]||a.seen.has(key))
 a.seen.add(key);a.pair=[x,y,m]
 stage.innerHTML=arcTop('Série · '+a.right)+comparison(x,y,m,'guess')+'</div></section>'
}
function guess(up){
 if(!arc||arc.phase!=='compare')return
 const [x,y,m]=arc.pair,ok=up===(y[m]>x[m])
 if(ok)arc.right++
 tone(ok?740:165)
 for(const key of ['eye','study','instinct'])award(key,ok,arc.right)
 arcFeedback(ok,ok?'Bien vu !':'Fin de série',metrics[m]+' · '+entries[x[0]][1]+' '+fmt(x[m])+' '+(y[m]>x[m]?'<':'>')+' '+entries[y[0]][1]+' '+fmt(y[m]),!ok)
}
function arcadeEnd(){
 if(!arc||arc.phase==="done")return
 const a=arc,m=a.mode,p=trophies(),title=arcModes[m][0],scores=m<2?[a.right]:a.points
 const result=Math.max(...scores),record=result>p.records[m]
 p.records[m]=Math.max(result,p.records[m]);p.plays[m]++;keepTrophies()
 award('all',true,Math.min(...p.plays));recordPlay(title,result)
 active=live=false;a.phase='done'
 records.unshift({date:new Date().toLocaleDateString('fr-FR'),mode:title,scores})
 save('runs',records.slice(0,20))
 const verdict=m<2?result+' bonne'+(result===1?' réponse':'s réponses'):scores[0]===scores[1]?'Égalité !':'Victoire de '+localName(scores[0]>scores[1]?0:1)
 stage.innerHTML=arcTop(title+' · Terminé')+'<h3>'+verdict+'</h3>'+progressCash({mini:m,correct:a.right})+(m>=2?arcScores():'')+'<p>'+(record?'Nouveau record !':'Record personnel')+' · '+p.records[m]+'</p>'+(a.gained.length?'<p class="good">Succès · '+[...new Set(a.gained)].map(x=>achievements[x][0]+' '+roman[tier(x)]).join(' · ')+'</p>':'')+'<div class="actions"><button class="btn" onclick="arcadeHub()">Mini-jeux</button><button class="btn primary" onclick="beginArc('+m+')">Rejouer</button></div><button class="skip" onclick="gallery()">Voir les succès</button></div></section>'
}
document.addEventListener('keydown',e=>{
 if(!arc||dialog.open||e.defaultPrevented||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return
 const k=e.key.toLowerCase()
 if(arc.phase==='buzz'&&(k==='a'||k==='l')){e.preventDefault();buzz(k==='a'?0:1)}
 if(arc.phase==='compare'&&['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();guess(e.key==='ArrowUp')}
})

const borders=[[1,'Acier','#abbfd2'],[3,'Jade','#46eac3'],[5,'Saphir','#61baff'],[10,'Améthyste','#cf93ff'],[20,'Solaire','#ffcb59'],[35,'Aurore','#ff8d8a']]
const titleNames={ascent:'Éclaireur des cimes',clean:'Fléau des dragons',perfect:'Oracle de la Faille',stand:'Dernier rempart',iron:'Indomptable',last:'Trompe-la-mort',eye:'Œil de lynx',study:'Stratège',instinct:'Visionnaire',draft:'Capitaine',rare:'Collectionneur de perles',pact:'Architecte',buzz:'Éclair',steal:'Voleur de points',sweep:'Maître du buzzer',all:'Tout-terrain',flame:'Gardien du feu'}
const questPool=[
 [['games',2,45,'Terminer 2 parties'],['games',3,65,'Terminer 3 parties'],['xp',80,45,'Obtenir 80 XP de jeu']],
 [['kills',3,65,'Vaincre 3 monstres'],['climb',1,55,'Terminer une ascension'],['hits',10,60,'Réussir 10 réponses en ascension']],
 [['mini',1,40,'Finir un mini-jeu'],['mini',2,60,'Finir 2 mini-jeux'],['types',2,65,'Jouer à 2 mini-jeux différents']]
]
function xpLevel(x){return 1+Math.floor(x/250)}
function missions(p=trophies()){
 const day=parisDay()
 if(p.daily?.day!==day)p.daily={day,counts:{},modes:[]}
 return questPool.map((list,i)=>list[(Math.floor(day/[1,3,9][i])+i+day)%list.length])
}
function progressCash({climb=null,mini=null,correct=0,win=false}){
 const p=trophies(),qs=missions(p),d=p.daily,before=p.xp
 const gain=climb?40+climb.hits*4+climb.k*5:15+Math.min(correct,25)*3+(win?15:0)
 if(mini!==null&&!d.modes.includes(mini))d.modes.push(mini)
 const delta={games:1,xp:gain,kills:climb?.k||0,hits:climb?.hits||0,climb:climb?1:0,mini:mini===null?0:1,types:d.modes.length}
 let extra=0,completed=0
 for(const [k,target,reward] of qs){
  const n=d.counts[k]||0
  d.counts[k]=Math.min(target,k==='types'?delta.types:n+delta[k])
  if(n<target&&d.counts[k]===target){extra+=reward;completed++}
 }
 p.xp+=gain+extra
 keepTrophies()
 const l=xpLevel(p.xp)
 return '<div class="xpEarned" role="status">+'+(gain+extra)+' XP'+(extra?' · dont '+extra+' XP de quêtes ('+completed+')':'')+' · '+(l>xpLevel(before)?'Niveau atteint ! ':'Niv. ')+l+'</div>'
}
function equipped(p){return Object.hasOwn(titleNames,p.title)&&tier(p.title)?titleNames[p.title]:'Aventurier'}
function titlesMenu(){
 const p=trophies()
 modal('Mes titres','<p class="muted">Atteins le premier palier d’un succès pour obtenir son titre.</p><div class="titleRack"></div>')
 const rack=dialog.querySelector('.titleRack')
 for(const [id,title] of [['','Aventurier'],...Object.entries(titleNames)]){
  const btn=document.createElement('button'),locked=id&&!tier(id)
  btn.disabled=!!locked
  btn.innerHTML='<b>'+title+'</b><small>'+(title===equipped(p)?'✓ Équipé':locked?'À débloquer · '+achievements[id][0]:'Équiper')+'</small>'
  btn.onclick=()=>{p.title=id;keepTrophies();profilePage()}
  rack.append(btn)
 }
}
function drawJourney(){
 const p=trophies(),level=xpLevel(p.xp),frame=borders.filter(([l])=>l<=level).at(-1),next=borders.find(([l])=>l>level)
 const avatar=stage.querySelector('.profileMonogram')
 avatar.style.setProperty('--gem',frame[2])
 avatar.dataset.level=level
 avatar.title='Niveau '+level+' · '+frame[1]
 stage.querySelector('.playerName h2').insertAdjacentHTML('afterend','<button class="playerTitle" onclick="titlesMenu()">'+equipped(p)+' ✧</button>')
 const cards=missions(p).map(([k,target,reward,label])=>{
  const n=p.daily.counts[k]||0
  return '<div class="quest '+(n===target?'achieved':'')+'"><b>'+label+'</b><span>'+n+' / '+target+'</span><div class="rankLine"><i style="width:'+100*n/target+'%"></i></div><small>'+(n===target?'✓ Reçu · ':'')+'+'+reward+' XP</small></div>'
 }).join('')
 stage.querySelector('.profileTop').insertAdjacentHTML('afterend','<div class="playerGrid"><section class="cardStat xpPanel"><div class="label">Niveau '+level+' · '+frame[1]+'</div><h3>'+fmt(p.xp)+' XP</h3><div class="rankLine"><i style="width:'+p.xp%250/2.5+'%"></i></div><p>'+(250-p.xp%250)+' XP avant le niveau '+(level+1)+'</p><small>'+(next?'Prochaine bordure · '+next[1]+' au niveau '+next[0]:'Toutes les bordures obtenues')+'</small><button class="titleChoice" onclick="titlesMenu()">Choisir un titre · '+(1+Object.keys(titleNames).filter(k=>tier(k)).length)+' / 18</button></section><section class="cardStat quests"><div class="label">Quêtes du jour</div>'+cards+'<small>Bonus automatiques en fin de partie. Renouvellement à minuit, heure de Paris.</small></section></div>')
 const note=stage.querySelector('.profileNote')
 note.textContent=(user&&!localFile?'Progression liée au compte. ':'Progression enregistrée sur ce navigateur. ')+'Sur un même clavier, les mini-jeux affichent le meilleur score des deux joueurs. En duel local, l’ascension du joueur 1 compte pour le profil.'
 note.insertAdjacentHTML('beforebegin','<small id="syncState" role="status"></small>')
 showSync()
}
function journeyLink(){
 const p=trophies(),done=missions(p).filter(([k,n])=>p.daily.counts[k]>=n).length
 return 'Niv. '+xpLevel(p.xp)+' · Quêtes du jour '+done+'/3'
}
function refreshJourney(){
 if(active)return
 if($('journeyLink'))$('journeyLink').textContent=journeyLink()
 if(document.body.classList.contains('profileScreen')&&!dialog.open&&trophies().daily?.day!==parisDay())profilePage()
}
setInterval(refreshJourney,30000)
document.addEventListener('visibilitychange',refreshJourney)

let cloud=null
function showSync(){
 if($('syncState'))$('syncState').textContent=cloud?.message||''
}
function startCloud(snapshot){
 cloud=null
 if(localFile||!user)return
 const key=trophyKey(),rev=snapshot?.rev||0
 const pending=read(key+':pending',null)
 if(snapshot&&pending!==rev){profiles.set(key,snapshot.data);save(key,snapshot.data)}
 cloud={key,owner:user,rev,last:snapshot?JSON.stringify(snapshot.data):null,message:'',busy:null,dirty:false}
}
function queueCloud(){
 const c=cloud
 if(!c||c.key!==trophyKey()||c.conflict)return
 c.dirty=true
 save(c.key+':pending',c.rev)
 queueMicrotask(()=>flushCloud(c))
}
async function flushCloud(c=cloud){
 if(!c||c!==cloud||c.conflict)return
 if(c.busy)return c.busy
 c.busy=(async()=>{
  while(c===cloud&&c.dirty){
   c.dirty=false
   const {visit,...data}=trophies()
   const json=JSON.stringify(data)
   if(c.last===json){save(c.key+':pending',null);continue}
   try{
    const r=await api('progress',{owner:c.owner,rev:c.rev,data})
    if(c!==cloud)return
    c.rev=r.rev;c.last=json;c.message=''
    save(c.key+':pending',c.dirty?c.rev:null)
   }catch(e){
    if(c!==cloud)return
    c.conflict=e.status===409
    c.dirty=true
    c.message=c.conflict?'Une autre session a enregistré une progression. Recharge la page pour retrouver sa sauvegarde.':'Sauvegarde en attente. Vérifie ta connexion.'
    showSync()
    if(!c.conflict)setTimeout(()=>flushCloud(c),10000)
    break
   }
   showSync()
  }
 })()
 try{await c.busy}finally{c.busy=null}
}
window.addEventListener('online',()=>flushCloud())
