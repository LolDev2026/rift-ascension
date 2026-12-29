const roster=[["Aatrox", 650, 38, 345, 175, 60, 0.651, 12], ["Ahri", 590, 21, 330, 550, 53, 0.668, 22], ["Akali", 600, 23, 345, 125, 62, 0.625, 23], ["Akshan", 610, 26, 330, 500, 52, 0.638, 4], ["Alistar", 685, 40, 335, 125, 62, 0.625, 16], ["Ambessa", 630, 35, 335, 125, 63, 0.625, 2], ["Amumu", 685, 33, 335, 125, 57, 0.736, 14], ["Anivia", 550, 19, 325, 600, 51, 0.658, 13], ["Annie", 560, 23, 335, 625, 50, 0.61, 19], ["Aphelios", 600, 26, 325, 550, 55, 0.665, 7], ["Ashe", 610, 26, 325, 600, 59, 0.658, 20], ["AurelionSol", 600, 22, 340, 550, 58, 0.625, 6], ["Aurora", 607, 23, 335, 550, 53, 0.668, 3], ["Azir", 575, 25, 330, 550, 56, 0.625, 7], ["Bard", 630, 32, 335, 500, 52, 0.658, 11], ["Belveth", 580, 28, 340, 150, 55, 0.67, 4], ["Blitzcrank", 600, 37, 325, 125, 62, 0.625, 21], ["Brand", 570, 24, 340, 550, 57, 0.681, 13], ["Braum", 610, 35, 335, 125, 55, 0.644, 9], ["Briar", 625, 30, 340, 125, 60, 0.644, 3], ["Caitlyn", 580, 27, 325, 650, 62, 0.681, 23], ["Camille", 650, 35, 340, 125, 68, 0.644, 8], ["Cassiopeia", 610, 18, 335, 550, 53, 0.647, 12], ["Chogath", 644, 38, 345, 125, 69, 0.658, 11], ["Corki", 610, 27, 325, 550, 52, 0.644, 11], ["Darius", 652, 37, 340, 175, 64, 0.625, 18], ["Diana", 640, 31, 345, 150, 57, 0.625, 16], ["Draven", 675, 29, 330, 550, 64, 0.679, 14], ["DrMundo", 640, 32, 345, 125, 61, 0.67, 11], ["Ekko", 655, 32, 340, 125, 58, 0.688, 13], ["Elise", 620, 30, 330, 550, 55, 0.625, 9], ["Evelynn", 642, 37, 335, 125, 61, 0.667, 18], ["Ezreal", 600, 24, 325, 550, 60, 0.625, 22], ["Fiddlesticks", 650, 34, 335, 480, 55, 0.625, 12], ["Fiora", 620, 33, 345, 150, 66, 0.69, 16], ["Fizz", 640, 26, 335, 175, 58, 0.658, 16], ["Galio", 600, 24, 340, 150, 59, 0.625, 11], ["Gangplank", 630, 31, 345, 125, 64, 0.658, 12], ["Garen", 690, 38, 340, 175, 69, 0.625, 19], ["Gnar", 540, 32, 335, 175, 60, 0.625, 10], ["Gragas", 640, 38, 330, 125, 64, 0.675, 14], ["Graves", 625, 33, 340, 425, 66, 0.475, 13], ["Gwen", 620, 39, 340, 150, 63, 0.69, 6], ["Hecarim", 625, 32, 345, 175, 66, 0.67, 12], ["Heimerdinger", 558, 19, 340, 550, 56, 0.658, 9], ["Hwei", 580, 21, 330, 550, 54, 0.69, 3], ["Illaoi", 656, 35, 350, 125, 65, 0.625, 6], ["Irelia", 630, 36, 335, 200, 65, 0.656, 16], ["Ivern", 630, 27, 330, 475, 50, 0.644, 6], ["Janna", 570, 28, 325, 550, 47, 0.625, 17], ["JarvanIV", 640, 36, 340, 175, 64, 0.658, 15], ["Jax", 650, 36, 350, 125, 68, 0.638, 17], ["Jayce", 590, 22, 335, 125, 59, 0.658, 12], ["Jhin", 655, 24, 330, 550, 61, 0.625, 13], ["Jinx", 610, 26, 325, 525, 59, 0.625, 15], ["Kaisa", 640, 25, 335, 525, 59, 0.644, 16], ["Kalista", 560, 24, 330, 525, 57, 0.694, 6], ["Karma", 630, 28, 335, 525, 49, 0.625, 15], ["Karthus", 620, 21, 335, 450, 46, 0.625, 10], ["Kassadin", 646, 21, 335, 150, 59, 0.64, 9], ["Katarina", 672, 32, 335, 125, 58, 0.658, 19], ["Kayle", 670, 26, 335, 175, 50, 0.625, 18], ["Kayn", 655, 38, 340, 175, 68, 0.669, 8], ["Kennen", 580, 29, 335, 550, 48, 0.625, 10], ["Khazix", 643, 32, 345, 125, 60, 0.668, 8], ["Kindred", 595, 29, 325, 500, 65, 0.625, 9], ["Kled", 410, 35, 345, 125, 65, 0.625, 4], ["KogMaw", 635, 24, 330, 500, 61, 0.665, 16], ["KSante", 625, 36, 330, 150, 64, 0.688, 4], ["Leblanc", 598, 22, 340, 525, 55, 0.658, 14], ["LeeSin", 645, 36, 345, 125, 66, 0.651, 19], ["Leona", 646, 38, 335, 125, 60, 0.625, 18], ["Lillia", 605, 24, 330, 325, 61, 0.625, 6], ["Lissandra", 620, 22, 325, 550, 55, 0.656, 9], ["Locke", 620, 32, 340, 125, 58, 0.688, 1], ["Lucian", 641, 28, 335, 500, 60, 0.638, 17], ["Lulu", 565, 26, 330, 550, 47, 0.625, 14], ["Lux", 580, 21, 330, 550, 54, 0.669, 22], ["Malphite", 665, 40, 335, 125, 62, 0.736, 14], ["Malzahar", 580, 18, 335, 500, 55, 0.625, 13], ["Maokai", 665, 35, 335, 125, 64, 0.8, 11], ["MasterYi", 640, 33, 355, 175, 65, 0.679, 18], ["Mel", 590, 21, 330, 550, 52, 0.625, 3], ["Milio", 560, 26, 330, 525, 48, 0.625, 3], ["MissFortune", 625, 25, 325, 550, 55, 0.656, 23], ["MonkeyKing", 610, 31, 340, 175, 66, 0.69, 9], ["Mordekaiser", 645, 37, 335, 175, 61, 0.625, 13], ["Morgana", 630, 25, 335, 450, 56, 0.625, 20], ["Naafiri", 610, 28, 340, 125, 55, 0.663, 4], ["Nami", 560, 29, 335, 550, 54, 0.644, 15], ["Nasus", 650, 34, 350, 125, 67, 0.638, 13], ["Nautilus", 646, 39, 325, 175, 58, 0.706, 11], ["Neeko", 610, 21, 340, 550, 48, 0.625, 10], ["Nidalee", 610, 32, 335, 525, 58, 0.638, 16], ["Nilah", 570, 27, 340, 225, 58, 0.697, 3], ["Nocturne", 640, 36, 345, 125, 62, 0.721, 10], ["Nunu", 610, 29, 345, 125, 61, 0.625, 12], ["Olaf", 645, 35, 350, 125, 68, 0.72, 11], ["Orianna", 565, 20, 325, 525, 44, 0.658, 13], ["Ornn", 660, 33, 335, 175, 69, 0.625, 5], ["Pantheon", 650, 40, 345, 175, 64, 0.658, 13], ["Poppy", 610, 35, 345, 125, 56, 0.658, 13], ["Pyke", 670, 37, 330, 150, 62, 0.667, 12], ["Qiyana", 590, 31, 335, 150, 64, 0.688, 10], ["Quinn", 565, 28, 330, 525, 59, 0.668, 7], ["Rakan", 610, 30, 335, 300, 62, 0.635, 12], ["Rammus", 645, 35, 335, 125, 65, 0.7, 12], ["RekSai", 600, 35, 340, 175, 62, 0.667, 5], ["Rell", 620, 30, 315, 175, 55, 0.625, 4], ["Renata", 545, 27, 330, 550, 49, 0.625, 5], ["Renekton", 660, 35, 345, 125, 69, 0.665, 15], ["Rengar", 590, 34, 345, 125, 68, 0.667, 9], ["Riven", 630, 33, 340, 125, 64, 0.625, 18], ["Rumble", 640, 36, 345, 125, 64, 0.644, 6], ["Ryze", 620, 22, 340, 550, 55, 0.658, 14], ["Samira", 630, 26, 335, 500, 57, 0.658, 6], ["Sejuani", 630, 34, 340, 150, 66, 0.688, 13], ["Senna", 530, 25, 330, 600, 50, 0.625, 12], ["Seraphine", 570, 26, 330, 525, 50, 0.669, 13], ["Sett", 670, 33, 340, 125, 60, 0.625, 11], ["Shaco", 630, 30, 345, 125, 63, 0.694, 16], ["Shen", 610, 34, 340, 125, 64, 0.751, 13], ["Shyvana", 625, 35, 350, 150, 62, 0.638, 8], ["Singed", 650, 34, 345, 125, 63, 0.7, 12], ["Sion", 655, 36, 345, 175, 68, 0.679, 11], ["Sivir", 600, 30, 335, 500, 60, 0.625, 19], ["Skarner", 630, 33, 335, 150, 63, 0.625, 6], ["Smolder", 575, 24, 330, 550, 58, 0.638, 2], ["Sona", 550, 26, 325, 550, 49, 0.644, 17], ["Soraka", 605, 32, 325, 550, 50, 0.625, 18], ["Swain", 595, 23, 330, 525, 58, 0.625, 10], ["Sylas", 600, 29, 340, 175, 61, 0.645, 9], ["Syndra", 583, 25, 330, 550, 54, 0.658, 13], ["TahmKench", 640, 39, 335, 175, 56, 0.658, 7], ["Taliyah", 550, 18, 330, 525, 58, 0.658, 6], ["Talon", 658, 30, 335, 125, 68, 0.625, 12], ["Taric", 645, 40, 340, 150, 55, 0.625, 7], ["Teemo", 615, 24, 330, 500, 54, 0.69, 15], ["Thresh", 620, 33, 330, 450, 54, 0.625, 16], ["Tristana", 640, 30, 325, 550, 60, 0.656, 18], ["Trundle", 650, 37, 350, 175, 68, 0.67, 8], ["Tryndamere", 696, 33, 345, 175, 66, 0.67, 13], ["TwistedFate", 604, 24, 330, 525, 52, 0.625, 16], ["Twitch", 630, 27, 330, 550, 59, 0.679, 14], ["Udyr", 664, 31, 350, 125, 62, 0.65, 6], ["Urgot", 655, 36, 330, 350, 63, 0.625, 8], ["Varus", 600, 24, 330, 575, 59, 0.658, 15], ["Vayne", 580, 23, 330, 550, 60, 0.658, 19], ["Veigar", 580, 18, 340, 550, 52, 0.625, 16], ["Velkoz", 590, 22, 340, 525, 55, 0.643, 7], ["Vex", 590, 23, 335, 550, 54, 0.669, 4], ["Vi", 655, 30, 340, 125, 61, 0.644, 13], ["Viego", 630, 34, 345, 200, 57, 0.658, 7], ["Viktor", 600, 23, 330, 525, 53, 0.658, 8], ["Vladimir", 600, 24, 330, 450, 55, 0.658, 14], ["Volibear", 650, 35, 340, 150, 65, 0.625, 11], ["Warwick", 620, 33, 335, 125, 65, 0.638, 16], ["Xayah", 630, 25, 330, 525, 60, 0.658, 12], ["Xerath", 575, 22, 340, 525, 55, 0.658, 9], ["XinZhao", 620, 35, 345, 175, 63, 0.645, 12], ["Yasuo", 590, 32, 345, 175, 60, 0.697, 19], ["Yone", 620, 33, 345, 175, 62, 0.625, 12], ["Yorick", 650, 36, 340, 175, 62, 0.625, 10], ["Yunara", 590, 25, 325, 575, 55, 0.65, 2], ["Yuumi", 500, 25, 330, 425, 49, 0.625, 10], ["Zaahen", 640, 36, 345, 175, 63, 0.625, 1], ["Zac", 685, 33, 340, 175, 60, 0.736, 10], ["Zed", 654, 32, 345, 125, 63, 0.651, 14], ["Zeri", 600, 24, 330, 550, 56, 0.658, 6], ["Ziggs", 606, 21, 325, 550, 55, 0.656, 12], ["Zilean", 574, 24, 335, 550, 52, 0.658, 8], ["Zoe", 630, 21, 340, 550, 58, 0.658, 10], ["Zyra", 574, 29, 340, 575, 53, 0.681, 12]]
function makeArenaEngine({pool,entries,draw,damage}){
 function create(m,label){
  const cards=draw().map(q=>pool.indexOf(q))
  const pairs=[]
  for(let i=0;i<10;i++){
   const k=i%7+1
   let x=Math.floor(Math.random()*roster.length),y
   do y=Math.floor(Math.random()*roster.length)
   while(roster[x][k]===roster[y][k]||pairs.some(([l,r,t])=>k===t&&[l,r].includes(x)&&[l,r].includes(y)))
   pairs.push([x,y,k])
  }
  return {m,cards,pairs,labels:[label],lives:[3,3],score:[0,0],ready:[false,false],phase:'lobby',round:0,turn:0,rev:0,token:0,until:0,who:-1,used:[],message:''}
 }
 function jump(s,phase,until){s.phase=phase;s.until=until;s.token++}
 function start(s,now){
  s.answered=[false,false];s.steal=false;s.message=''
  s.who=s.m===2?(s.round+s.turn)%2:-1
  const sec=[Math.max(6,20-2*Math.floor(s.round/3)),10,15,12][s.m]
  jump(s,s.m===3?'buzz':'play',now+sec*1000)
 }
 function settle(s,now,msg=''){
  if(s.m===0)for(let i=0;i<2;i++)if(!s.answered[i])s.lives[i]--
  if(s.m===1){
   const [x,y,m]=s.pairs[s.round]
   msg=entries[roster[x][0]][1]+' '+roster[x][m]+' • '+entries[roster[y][0]][1]+' '+roster[y][m]
  }
  if(s.m===0)msg='Exemple · '+entries[pool[s.cards[s.round]].a[0]][1]
  s.message=msg||'Temps écoulé'
  jump(s,'feedback',now+2300)
 }
 function timeout(s,now){
  if(s.m===3&&s.phase==='play'&&!s.steal){
   s.who=1-s.who;s.steal=true;jump(s,'play',now+6000)
  }else settle(s,now)
 }
 function tick(s,now){
  if(!s.until||now<s.until)return
  if(s.phase==='countdown')return start(s,now)
  if(s.phase==='feedback'){
   if(s.m===2&&s.turn<3){s.turn++;return start(s,now)}
   s.turn=0;s.used=[];s.round++
   if(s.round>=[24,10,5,9][s.m]||(s.m===0&&Math.min(...s.lives)<=0))return jump(s,'end',0)
   return start(s,now)
  }
  timeout(s,now)
 }
 function act(s,i,b,now){
  const before=JSON.stringify(s)
  tick(s,now)
  const {move,id}=b
  if(move==='ready'&&s.phase==='lobby'&&s.labels.length===2){
   s.ready[i]=true
   if(s.ready.every(Boolean))jump(s,'countdown',now+3200)
  }
  if(b.token===s.token){
   if(s.phase==='buzz'&&move==='buzz'){
    s.who=i;jump(s,'play',now+6000)
   }else if(s.phase==='play'&&!s.answered[i]&&(s.who===-1||s.who===i)){
    if(s.m===1&&typeof b.up==='boolean'&&move==='guess'){
     const [x,y,m]=s.pairs[s.round]
     if(b.up===(roster[y][m]>roster[x][m]))s.score[i]++
     s.answered[i]=true
     if(s.answered.every(Boolean))settle(s,now)
    }else if(s.m!==1){
     const q=pool[s.cards[s.round]]
     if(move==='answer'&&q.a.includes(id)&&!s.used.includes(entries[id][1])){
      const pts=s.m===2?damage(q,id):1
      s.score[i]+=pts;s.answered[i]=true
      if(s.m===2)s.used.push(entries[id][1])
      if(s.m!==0||s.answered.every(Boolean))settle(s,now,s.labels[i]+' · '+entries[id][1]+'  +'+pts)
     }else if(move==='pass'&&s.m>=2)timeout(s,now)
    }
   }
  }
  if(before!==JSON.stringify(s)){s.rev++;return true}
  return false
 }
 function view(s,i,now,code){
  const {cards,pairs,...rest}=s
  return {...rest,code,you:i,card:cards[s.round],pair:pairs[s.round],now}
 }
 return {create,act,view}
}
if(typeof module!=='undefined'&&module.exports)module.exports=makeArenaEngine(require('./core.js'))
if(typeof document!=='undefined'){
 $('settings').innerHTML=svg('M3 6H7M11 6H21M3 12H14M18 12H21M3 18H5M9 18H21 M11 6A2 2 0 1 1 7 6A2 2 0 1 1 11 6 M18 12A2 2 0 1 1 14 12A2 2 0 1 1 18 12 M9 18A2 2 0 1 1 5 18A2 2 0 1 1 9 18',21)
}
let roomUI=null
function nickKey(){return 'nickname:'+(user?user.toLowerCase():'-')}
function localName(i){
 const nickname=read(i?'secondName':nickKey(),'')
 return validPseudo(nickname)?nickname:(!i&&user?user:'Joueur '+(i+1))
}
function motionSetting(){document.documentElement.classList.toggle('still',read('still',false));$('sparks').style.display=read('still',false)?'none':''}
function settings(){
 modal('Paramètres','<div class="settingsBox"><div class="line"><label for="vol">Volume des effets</label><strong id="percent"></strong></div><input id="vol" type="range" min="0" max="100" step="1"><div class="line"><label for="mute">Couper le son</label><input id="mute" type="checkbox"></div><div class="line"><label for="motion">Réduire les animations</label><input type="checkbox" id="motion"></div><form id="prefForm" class="userform"><label>Pseudo affiché<input id="nick" autocomplete="off" maxlength="20" placeholder="Joueur 1"></label><label>Deuxième joueur local<input id="otherNick" maxlength="20" placeholder="Joueur 2"></label><small class="muted" id="identity"></small><span id="message" role="status"></span><button class="btn primary">Enregistrer</button></form></div>')
 const v=$('vol'),mute=$('mute'),motion=$('motion')
 $('nick').value=read(nickKey(),user||'');$('otherNick').value=read('secondName','')
 $('identity').textContent=(user?'Identifiant de connexion et d’amitié inchangé · '+user+'. ':'')+'Pseudo de 3 à 20 lettres, chiffres ou _. Les réglages audio sont immédiats.'
 v.value=volume;mute.checked=!sound;motion.checked=read('still',false)
 function apply(){save('volume',volume);save('sound',sound);drawSound();$('percent').textContent=volume+' %';mute.checked=!sound}
 apply()
 v.oninput=()=>{volume=Number(v.value);sound=volume>0;apply()}
 v.onchange=()=>tone(550)
 mute.onchange=()=>{sound=!mute.checked;if(sound&&!volume){v.value=volume=65}apply();tone()}
 motion.onchange=()=>{save('still',motion.checked);motionSetting()}
 $('prefForm').onsubmit=async e=>{
  e.preventDefault()
  const a=$('nick').value.trim(),b=$('otherNick').value.trim()
  if((a&&!validPseudo(a))||(b&&!validPseudo(b)))return note('Utilise 3 à 20 caractères sans accent ni espace.')
  if(a&&b&&a.toLowerCase()===b.toLowerCase())return note('Choisis deux pseudos différents.')
  const btn=e.currentTarget.querySelector('button');btn.disabled=true
  try{
   if(user&&!localFile)await api('nickname',{name:a||user})
   if(user&&localFile){const p=localProfiles(),profile=p['p:'+user.toLowerCase()];if(profile){profile.alias=a||user;saveProfiles(p)}}
   save(nickKey(),a);save('secondName',b)
   setUser(user)
   note('Paramètres enregistrés. Ferme cette fenêtre pour reprendre.')
  }catch(err){note(err.message)}finally{btn.disabled=false}
 }
}
const metricArt=[
 [],['#6ddb88','M12 21 3 12C-2 4 8 0 12 7C16 0 26 4 21 12ZM6 12H9L11 9L13 15L15 12H18'],
 ['#ffc66d','M12 2 21 5 20 14Q18 19 12 22Q6 19 4 14L3 5ZM12 5V18M7 8 12 6 17 8'],
 ['#e9e1b5','M10 3H18L16 11 20 15 19 19 4 21 3 17 10 12ZM3 5H7M2 9H6M1 13H4M10 12L15 14'],
 ['#65d8ff','M20 12A8 8 0 1 1 4 12A8 8 0 1 1 20 12M12 1V7M12 17V23M1 12H7M17 12H23M14 12A2 2 0 1 1 10 12A2 2 0 1 1 14 12'],
 ['#ff944c','M3 21 8 16M3 13 11 21M7 15 16 4 22 2 20 8 9 17M12 12 19 5'],
 ['#ffe06c','M14 2 4 14 11 13 9 22 20 9 13 10ZM2 6H7M1 9H4M18 16H23M16 19H21'],
 ['#c5a1ff','M3 7 12 2 21 7 12 12ZM3 12 12 17 21 12M3 17 12 22 21 17']
]
function metricIcon(m,size){const [color,path]=metricArt[m];return '<span class="statArt" style="color:'+color+'">'+svg(path,size)+'</span>'}
function metricTitle(m){return '<div class="metricTitle">'+metricIcon(m,32)+metrics[m]+'</div>'}
function comparison(x,y,m,fn){
 const cell=(z,value)=>'<div class="cmp"><small>'+entries[z[0]][1]+'</small><b>'+metricIcon(m,27)+value+'</b></div>'
 return metricTitle(m)+'<div class="compare">'+cell(x,fmt(x[m]))+'<i>VS</i>'+cell(y,'?')+'</div><p>La valeur de '+entries[y[0]][1]+' est-elle plus élevée ou plus basse ?</p><div class="actions"><button class="btn primary" onclick="'+fn+'(true)">↑ Plus élevée</button><button class="btn" onclick="'+fn+'(false)">↓ Plus basse</button></div><p class="muted">Données Riot · '+version+'</p>'
}
const remoteRules=['Trois vies chacun, jusqu’à 24 questions communes. Tu perds une vie si tu ne réponds pas à temps. La partie finit quand un joueur tombe à zéro. Le plus grand nombre de bonnes réponses gagne.','10 comparaisons identiques. Chacun a 10 secondes pour répondre, sans voir le choix adverse. Un point par bonne réponse.','5 manches de 4 choix. Choisis à tour de rôle en 15 secondes. Chaque réponse est unique dans sa manche. La rareté rapporte de 35 à 60 points.','9 questions. Le premier signal reçu par le serveur donne 6 secondes pour répondre. Sinon l’adversaire peut voler le point. Utilise Espace ou le bouton.']
function duelHelp(m){modal(arcModes[m][0],'<p>'+remoteRules[m]+'</p><p>Le chrono continue pendant la lecture.</p>')}
function roomMenu(m){
 if(!requireAccount())return
 modal('Duel · '+arcModes[m][0],'<div class="small">'+(localFile?'Test sur deux onglets':'En ligne')+'</div><p>'+remoteRules[m]+'</p>'+(localFile?'<p class="muted">Ouvre ce même fichier dans deux onglets du même navigateur et partage le code entre eux. Pour deux appareils, lance le serveur Node.js commun.</p>':'<p class="muted">Transmets le code à ton adversaire sur le même serveur. Un salon dure une heure.</p>')+'<button class="btn primary" onclick="remoteStart('+m+')">Créer le salon</button><form id="arenaJoin" class="join"><input aria-label="Code" placeholder="Code du salon" maxlength="10" required><button class="btn">Rejoindre</button></form><p id="message" role="status"></p>')
 $('arenaJoin').onsubmit=e=>{e.preventDefault();remoteStart(m,e.currentTarget.querySelector('input').value.trim().toUpperCase())}
}
const tabId=typeof window==='undefined'?'':Math.random().toString(36).slice(2)
let localEngine
async function exchange(b){
 if(!localFile)return api('arena',b)
 if(!navigator.locks||!persistent)throw Error('Ouvre le fichier téléchargé dans Chrome ou Brave, avec stockage local activé.')
 if(!localEngine)localEngine=makeArenaEngine({pool,entries,draw,damage})
 const code=b.move==='create'?crypto.getRandomValues(new Uint32Array(2)).join('').slice(0,10):b.code
 if(!/^[0-9]{10}$/.test(code))throw Error('Code invalide.')
 return navigator.locks.request('rift-arena-'+code,()=>{
  const key='rift:arena:'+code,now=Date.now()
  let r=JSON.parse(localStorage.getItem(key)||'null')
  if(b.move==='create')r={ids:[tabId],s:localEngine.create(b.m,localName(0)),time:now}
  if(!r||now-r.time>3600000)throw Error('Salon inconnu ou expiré.')
  if(b.move==='join'&&!r.ids.includes(tabId)&&r.ids.length===1){
   r.ids.push(tabId);r.s.labels.push(localName(0)===r.s.labels[0]?localName(1):localName(0));r.s.rev++
  }
  const i=r.ids.indexOf(tabId)
  if(i<0)throw Error('Salon complet.')
  if(localEngine.act(r.s,i,b,now)||['create','join'].includes(b.move))localStorage.setItem(key,JSON.stringify(r))
  return localEngine.view(r.s,i,now,code)
 })
}
function stopRemote(){
 if(!roomUI)return
 clearTimeout(roomUI.poll);clearInterval(roomUI.clock);roomUI=null;live=false
}
async function remoteStart(m,code){
 if(!requireAccount())return
 if(busy)return
 busy=true
 try{
  const state=await exchange({move:code?'join':'create',code,m})
  resetArcade();resetNet();dialog.close();active=true;live=false;arc=null
  document.body.className='game arcading'
  document.querySelector('footer').hidden=true
  roomUI={state,stamp:'',inflight:false,offset:0}
  renderRemote(state);scheduleRemote()
 }catch(e){note(e.message)}finally{busy=false}
}
function scheduleRemote(){
 const u=roomUI
 if(!u||u.state.phase==='end')return
 clearTimeout(u.poll)
 const ms=u.state.phase==='lobby'?900:u.state.m===3?240:440
 u.poll=setTimeout(()=>moveRemote('sync'),ms)
}
async function moveRemote(move,payload={}){
 const u=roomUI
 if(!u||u.state.phase==='end')return
 if(move!=='sync'&&u.inflight)return
 if(move!=='sync')u.inflight=true
 const {code,token}=u.state
 clearTimeout(u.poll)
 try{
  const state=await exchange({move,code,token,...payload})
  if(roomUI!==u)return
  if(state.rev>=u.state.rev)renderRemote(state)
  if($('remoteError'))$('remoteError').textContent=''
 }catch(e){if(roomUI===u&&$('remoteError'))$('remoteError').textContent=e.message}
 finally{if(move!=='sync')u.inflight=false;if(roomUI===u)scheduleRemote()}
}
function remoteGuess(up){moveRemote('guess',{up})}
function submitRemote(skip){
 if(!roomUI||!live)return
 const q=deck[idx],id=!skip&&match($('answer').value,q)
 if(!id&&!skip)return retry()
 if(id&&roomUI.state.used.includes(entries[id][1])){retry();$('error').textContent='Réponse déjà prise.';return}
 moveRemote(skip?'pass':'answer',{id})
}
function renderRemote(s){
 const u=roomUI,i=s.you,m=s.m
 u.state=s
 const stamp=[s.token,s.phase,s.phase==='lobby'?s.rev:'',s.answered?.[i]].join('/')
 if(u.stamp===stamp)return
 u.stamp=stamp;clearInterval(u.clock);live=false;suggestion=null
 const names=s.labels.map((x,j)=>validPseudo(x)?x:'Joueur '+(j+1))
 const side=j=>'<div class="side p'+j+' '+(s.who===j?'current':'')+'">'+(names[j]||'En attente')+(j===i?' · toi':'')+' <b>'+s.score[j]+'</b>'+(m===0?' ♥ '+s.lives[j]:'')+'</div>'
 const heading='<section class="arena" style="--accent:'+arcModes[m][4]+'"><div class="arcHead">'+arcIcon(m,38)+'<h2>'+arcModes[m][0]+'</h2><button class="skip" onclick="leave()">Quitter</button></div><div class="question"><div class="small">Duel · '+s.code+' <span id="remain"></span></div><div class="versus">'+side(0)+side(1)+'</div>'
 let html='',input=false
 const q=pool[s.card]
 if(s.phase==='lobby'){
  html='<h2 class="roomcode">'+s.code+'</h2><p>'+(names.length===1?'Partage le code du salon.':s.ready[i]?'En attente de ton adversaire…':remoteRules[m])+'</p><button class="btn primary" onclick="moveRemote(\'ready\')" '+(names.length<2||s.ready[i]?'disabled':'')+'>Je suis prêt</button>'
 }else if(s.phase==='countdown')html='<h3>Prépare-toi !</h3>'
 else if(s.phase==='end'){
  active=false
  const winner=s.score[0]===s.score[1]?'Égalité':s.score[i]>s.score[1-i]?'Victoire !':'Défaite'
  html='<h3>'+winner+'</h3><div class="actions"><button class="btn" onclick="arcadeHub()">Mini-jeux</button><button class="btn primary" onclick="roomMenu('+m+')">Autre duel</button></div>'
  html+=progressCash({mini:m,correct:m===2?Math.ceil(s.score[i]/60):s.score[i],win:s.score[i]>s.score[1-i]})
  recordPlay(arcModes[m][0]+' · Duel',s.score[i],true,s.score[i]>s.score[1-i])
  records.unshift({date:new Date().toLocaleDateString('fr-FR'),mode:arcModes[m][0]+' · Duel',scores:[s.score[i],s.score[1-i]]});save('runs',records.slice(0,20))
 }else{
  html='<div class="actor">Manche '+(s.round+1)+' / '+[24,10,5,9][m]+(m===2?' · Choix '+(s.turn+1)+'/4':'')+'</div>'
  if(s.phase==='feedback'){
   html+=(m===1?metricTitle(s.pair[2]):'')+'<h3 id="feedbackRemote"></h3>'
  }else if(s.answered[i])html+='<h3>Réponse enregistrée</h3><p>En attente de ton adversaire…</p>'
  else if(m===1)html+=comparison(roster[s.pair[0]],roster[s.pair[1]],s.pair[2],'remoteGuess')
  else {
   html+='<h3 id="remoteTitle"></h3><div class="picks" id="previous"></div>'
   if(s.phase==='buzz')html+='<button class="btn primary" onclick="moveRemote(\'buzz\')">Buzzer · Espace</button>'
   else if(s.who>=0&&s.who!==i)html+='<p>À '+names[s.who]+' de répondre…</p>'
   else{
    input=true;idx=0;deck=[q]
    html+=(s.steal?'<p>Vole le point !</p>':'')+'<div class="response-row"><div class="field"><input id="answer" placeholder="Réponse en FR ou EN…" aria-label="Réponse" maxlength="95" autocomplete="off"></div><button id="validate" class="btn primary">Valider ↵</button></div><div class="notice"><span id="error" class="bad"></span><button id="tips" disabled></button><div id="alternatives"></div></div>'+(m>=2?'<button class="skip" onclick="submitRemote(true)">Passer</button>':'')
   }
  }
 }
 stage.innerHTML=heading+html+'<p class="bad" role="alert" id="remoteError"></p></div></section>'
 if($('remoteTitle'))$('remoteTitle').textContent=q.t
 if($('previous'))$('previous').textContent=s.used.join(' · ')
 if($('feedbackRemote'))$('feedbackRemote').textContent=s.message
 deadline=Date.now()+s.until-s.now
 if(input){live=true;bindInput()}
 if(s.until){
  const show=()=>{if($('remain'))$('remain').textContent=Math.max(0,Math.ceil((deadline-Date.now())/1000))+' s'}
  show();u.clock=setInterval(show,100)
 }
}
if(typeof document!=='undefined'){
 document.addEventListener('keydown',e=>{
  if(!roomUI||dialog.open||e.repeat||e.defaultPrevented)return
  const s=roomUI.state
  if(s.phase==='buzz'&&e.code==='Space'){e.preventDefault();moveRemote('buzz')}
  if(s.m===1&&s.phase==='play'&&!s.answered[s.you]&&['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();remoteGuess(e.key==='ArrowUp')}
 })
 motionSetting()
}
