const $ = (id) => document.getElementById(id)
const paths = [
  'M5 31Q3 14 20 3Q37 14 35 31L20 37Z M8 28Q10 15 20 13Q30 15 32 28L20 33Z M14 22L17 24M26 22L23 24 M20 4V9',
  'M6 19L10 8L20 3L30 8L34 19V30L23 37V24L30 20H10L17 24V37L6 30ZM20 4V16M5 19H35M11 27V30M29 27V30',
  'M8 24L16 10L32 4L37 10L29 24L18 29M16 10L29 24M27 6L35 14M4 35L8 30M29 29L35 35M10 19H5L3 25M27 28L36 24V19 M21 29A8 8 0 1 1 5 29A8 8 0 1 1 21 29M13 26V32M10 29H16',
  'M7 17L14 10H26L33 17L30 28L20 34L10 28ZM7 18L2 13L4 5L10 11L13 7M33 18L38 13L36 5L30 11L27 7M8 22L3 25L2 31M32 22L37 25L38 31M10 28L7 35M30 28L33 35M15 20L17 22M25 20L23 22M20 11V16',
  'M4 28Q4 19 10 15L9 8L16 12L20 11L24 12L31 8L30 15Q36 19 36 28L29 34H11ZM10 25Q20 29 30 25M13 19L16 20M27 19L24 20M5 23L2 20M35 23L38 20M15 29L17 31H23L25 29',
  'M18 36L12 28L5 23L2 7L13 15L10 3L20 11L30 3L27 15L38 7L35 23L28 28L22 36ZM8 20Q20 9 32 20Q20 33 8 20ZM20 16L23 20L20 24L17 20Z',
  'M20 37L10 30L8 21L3 17L2 5L12 13L10 3L20 10L30 3L28 13L38 5L37 17L32 21L30 30ZM9 15L14 18M31 15L26 18M13 23L17 25M27 23L23 25M20 14L18 18L20 21L22 18ZM14 30L17 29L20 32L23 29L26 30M8 24L3 29M32 24L37 29',
  'M20 38L13 31L12 25L4 21L9 20L2 8L14 15L9 2L20 11L31 2L26 15L38 8L31 20L36 21L28 25L27 31ZM10 17L16 21L18 27M30 17L24 21L22 27M16 32L18 31M24 32L22 31M20 12V18M12 26L4 30L12 31M28 26L36 30L28 31',
]

function svg(d, n = 22, b = 24) {
  return (
    '<svg aria-hidden="true" width="' +
    n +
    '" height="' +
    n +
    '" viewBox="0 0 ' +
    b +
    ' ' +
    b +
    '" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    d +
    '"/></svg>'
  )
}
const mob = (k) => svg(paths[k], 44, 40)
const sword = svg('M3 21L8 16M3 14L10 21M7 15L17 3L22 2L21 7L9 17')
const duelIcon = svg(
  'M3 21L8 16M3 14L10 21M7 15L17 3L22 2L21 7L9 17 M21 21L16 16M21 14L14 21M9 10L3 7L2 2L7 3L11 8M14 13L17 16',
)
const trophy = svg(
  'M6 3H18V9Q18 15 12 16Q6 15 6 9ZM6 5H2Q2 12 7 12M18 5H22Q22 12 17 12M12 16V21M7 21H17',
  18,
)
$('help').innerHTML = svg(
  'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M9 9A3 3 0 1 1 13 12L12 13V14M12 17V17.2',
  19,
)
$('full').innerHTML = svg('M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15', 18)
function fullscreen() {
  ;(document.fullscreenElement
    ? document.exitFullscreen()
    : document.documentElement.requestFullscreen()
  ).catch(() => modal('Plein écran', 'Utilise F11 pour passer en plein écran.'))
}
function read(k, d) {
  try {
    return JSON.parse(localStorage.getItem('rift1' + k)) ?? d
  } catch {
    return d
  }
}
function save(k, v) {
  try {
    localStorage.setItem('rift1' + k, JSON.stringify(v))
  } catch {}
}
let volume=read("volume",65)
let sound = read('sound', true),
  ctx
function tone(f = 420) {
  if (!sound||!volume) return
  try {
    ctx ??= new AudioContext()
    let a = ctx.createOscillator(),
      b = ctx.createGain()
    a.frequency.value = f
    b.gain.value = .105*volume/100
    b.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.36)
    a.connect(b).connect(ctx.destination)
    a.start()
    a.stop(ctx.currentTime + 0.38)
  } catch {}
}
function drawSound() {
  $('sound').innerHTML = svg(
    'M3 9H7L12 5V19L7 15H3Z ' +
      (sound ? 'M16 9Q19 12 16 15M19 5Q25 12 19 19' : 'M16 10L21 15M21 10L16 15'),
    19,
  )
  $('sound').title = sound ? 'Couper le son' : 'Activer le son'
}
function toggleSound() {
  if(!volume){volume=65;save("volume",volume);sound=false}
  sound = !sound
  save('sound', sound)
  drawSound()
  tone()
}
drawSound()
const dialog = $('dialog'),
  stage = $('stage'),
  fmt = (n) => n.toLocaleString('fr-FR')
function modal(t, x) {
  dialog.innerHTML =
    '<button class="close" aria-label="Fermer" onclick="dialog.close()">×</button><h2>' + t + '</h2>' + x
  if (!dialog.open) dialog.showModal()
}
function rules() {
  if(roomUI)return duelHelp(roomUI.state.m)
  if(arc)return arcadeRules(arc.mode,true)
  modal(
    'Règles du jeu',
    '<p>8 adversaires, 3 questions chacun. Tu as de 30 à 10 secondes par réponse. Le chrono continue pendant la consultation des menus.</p><p>Une bonne réponse inflige 35 à 60 % des PV max. Trois bonnes réponses garantissent une élimination. Deux suffisent si leurs dégâts cumulés atteignent 100 %. La rareté est estimée à partir des choix précédents sur cet appareil, avec une estimation de départ selon le nombre de skins des champions et la présence des objets dans les boutiques et recettes. En ligne, tous les joueurs ont le même barème de départ. Le classement retient ton meilleur score individuel sur 24 questions. En duo local, changez de joueur à chaque question. En duo en ligne, vos deux scores s’additionnent. Chaque question accepte au moins 8 réponses différentes.</p><p>1 dégât = 1 point × le niveau du monstre. Les dégâts au-delà de ses PV comptent aussi. Une élimination rapporte 100 × son niveau. Après trois questions, tu avances même si le monstre survit.</p><p>Réponds en français ou en anglais. Appuie sur Entrée ou clique sur Valider. Après le résultat, appuie à nouveau sur Entrée pour continuer. Pour un objet, tu peux saisir un mot distinctif comme « mercure ». En cas de nom abrégé ou de faute de frappe, confirme la correction proposée avec Entrée ou d’un clic. Tu peux réessayer autant de fois que tu veux avant la fin du chrono. En duel local, chaque joueur effectue la même série de 24 questions à tour de rôle. Le meilleur score gagne.</p><p class="muted">Données Riot Data Dragon ' +
      version +
      ' · ' +
      fmt(pool.length) +
      ' questions. Rift Ascension est un projet indépendant, sans soutien officiel de Riot Games. Les opinions exprimées ne représentent ni Riot Games ni ses équipes. Les marques de Riot Games et de ses jeux appartiennent à Riot Games, Inc.</p>',
  )
}
function historyView() {
  modal(
    'Historique sur cet appareil',
    records.length
      ? records
          .slice(0, 20)
          .map(
            (r) =>
              '<div class="line"><small>' +
              r.date +
              '</small><span>' +
              r.mode +
              '</span><strong>' +
              r.scores.map(fmt).join(' / ') +
              ' pts</strong></div>',
          )
          .join('')
      : '<p>Tes parties terminées apparaîtront ici.</p>',
  )
}
let records = read('runs', []),
  best = read('best24', 0),
  counts = read('counts', {}),
  deck,
  player,
  duel,
  idx,
  life,
  score,
  timer,
  deadline,
  live = false,
  kills,
  results,
  stats,
  pending,
  active = false

function path(k = 0) {
  $('path').innerHTML = names
    .map(
      (n, j) =>
        '<button aria-label="' +
        n +
        '" onclick="details(' +
        j +
        ')" class="node ' +
        (j === k ? 'active' : j < k ? (kills[j] ? 'won' : 'lost') : '') +
        '">' +
        mob(j) +
        '<b></b><span>' +
        n +
        '</span></button>',
    )
    .join('')
}
function details(k) {
  modal(
    names[k],
    '<center>' +
      mob(k) +
      '</center><div class="line">Points de vie<strong>' +
      (k + 1) * 100 +
      '</strong></div><div class="line">3 questions<strong>' +
      times[k] +
      ' s chacune</strong></div><div class="line">Multiplicateur<strong>× ' +
      (k + 1) +
      '</strong></div><div class="line">Bonus d’élimination<strong>' +
      100 * (k + 1) +
      ' pts</strong></div>',
  )
}
function home() {
  resetArcade()
  resetNet()
  clearInterval(timer)
  active = live = false
  dialog.close()
  document.body.className = ''
  path()
  stage.innerHTML =
    '<section class="hero"><div class="eyebrow">Quiz League of Legends</div><h1>RIFT <span>ASCENSION</span></h1><p>Affronte 8 monstres de la Faille.<br>Plus ta réponse est rare, plus tu infliges de dégâts.</p><div class="actions"><button class="btn primary" onclick="launchSolo()">' +
    sword +
    (user && !localFile ? 'Solo classé' : 'Jouer en solo') +
    '</button><button class="btn" onclick="modes()">' +
    duelIcon +
    'Duo / Duel</button></div><div class="extra-actions"><button class="btn arcadeLaunch" onclick="arcadeHub()">'+svg("M3 8Q3 5 7 5H17Q21 5 21 9L23 18Q22 21 19 19L16 16H8L5 19Q2 21 1 18ZM6 10H10M8 8V12M15 11H15.2M18 9H18.2",26)+'Mini-jeux <em>4</em></button><button onclick="gallery()">'+trophy+'Succès <span id="badgeCount">'+badgeProgress()+'</span></button></div><div class="record">' +
    trophy +
    ' Record sur cet appareil <strong>' +
    fmt(best) +
    ' pts</strong></div><button id="journeyLink" onclick="profilePage()">'+journeyLink()+'</button></section>'
  if (!localFile) renderTopTen()
}
function leave() {
  if (active)
    modal(
      'Quitter la partie ?',
      '<p>Ta progression sera perdue.</p><div class="actions"><button class="btn" onclick="home()">Quitter</button><button class="btn primary" onclick="dialog.close()">Reprendre</button></div>',
    )
  else home()
}
function start(two, team = false) {
  resetNet()
  cooperative = team
  tone()
  active = true
  document.body.className = 'game'
  duel = two
  deck = draw()
  player = 1
  results = []
  pending = []
  if (two) handoff()
  else run()
}
function handoff() {
  path()
  stage.innerHTML =
    '<div class="panel"><div class="small">Duel local</div><h2>' +
    localName(player-1) +
    '</h2><p>' +
    (player === 1
      ? 'Deux joueurs, un seul écran. Le joueur 2 doit s’éloigner pendant la première partie.'
      : 'Passe le clavier au joueur 2. Les questions et les temps de réponse restent identiques.') +
    '</p><p>24 questions chacun. Le score le plus élevé gagne.</p><div class="actions"><button class="btn primary" onclick="run()">Je suis prêt</button></div></div>'
}
function run() {
  idx = 0
  score = 0
  kills = []
  stats = []
  nextTurn()
}

function near(a, b) {
  if (Math.abs(a.length - b.length) > 1 || Math.min(a.length, b.length) < 2) return false
  if (a.length > b.length) return near(b, a)
  let i = 0
  while (i < a.length && a[i] === b[i]) i++
  if (a.length !== b.length) return a.slice(i) === b.slice(i + 1)
  return (
    a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2))
  )
}
const by = {}
for (let [id, [type, fr, en, ...extra]] of Object.entries(entries)) {
  let list = (by[type] ??= [])
  for (let name of new Set([fr, en, ...extra])) {
    let key = norm(name)
    if (key) list.push({ key, id, label: name === en ? en : fr, alias: name !== fr && name !== en })
  }
}
const itemTerms = new Map()
function indexTerm(word, id, label) {
  const key = norm(word)
  if (
    key.length < 2 ||
    [
      'de',
      'des',
      'du',
      'les',
      'le',
      'la',
      'of',
      'the',
      'and',
      'for',
      'avec',
      'une',
      'un',
      'en',
      'au',
      'aux',
    ].includes(key)
  )
    return
  if (!itemTerms.has(key)) itemTerms.set(key, new Map())
  itemTerms.get(key).set(norm(entries[id][1]), { id, label })
}
for (const [id, [type, fr, en, ...aliases]] of Object.entries(entries)) {
  if (type !== 'item') continue
  for (const word of aliases) indexTerm(word, id, fr)
  for (const name of [en, fr]) {
    const words = name
      .replace(/['’]s\b/gi, '')
      .split(/[^a-zA-ZÀ-ÿœ0-9]+/)
      .filter((w) => norm(w).length >= 4)
    for (const word of words) indexTerm(word, id, name)
    if (words.length > 1) indexTerm(words.join(''), id, name)
  }
}
for (const key of ['merc', 'mercs', 'mercury', 'mercure', 'mercs boots', 'merc boots'])
  indexTerm(key, '3111', 'Sandales de Mercure')
function itemChoices(key) {
  let hits = itemTerms.get(key)
  if (!hits && key.length >= 4) {
    hits = new Map()
    for (const [term, options] of itemTerms)
      if (term.length >= 4 && near(key, term))
        for (const [label, x] of options) if (!hits.has(label)) hits.set(label, x)
  }
  if (!hits?.size || hits.size > 5) return []
  return [...hits.values()].sort(
    (a, b) =>
      Number(norm(entries[b.id][1]) === 'sandalesdemercure') -
      Number(norm(entries[a.id][1]) === 'sandalesdemercure'),
  )
}
let suggestion = null
function clearHint() {
  suggestion = null
  $('tips').textContent = ''
  $('tips').disabled = true
  $('alternatives').textContent = ''
  $('error').textContent = ''
}
function complete() {
  if (!live || !suggestion) return
  $('answer').value = suggestion.label
  clearHint()
  $('answer').focus()
}
function tryAnswer() {
  if (!live) return
  if (Date.now() >= deadline) return finish(true)
  const input = $('answer'),
    q = deck[idx],
    key = norm(input.value)
  if (suggestion && input.value === suggestion.raw) {
    complete()
    return finish(false)
  }
  clearHint()
  if (!key) {
    $('error').textContent = 'Écris une réponse avant de valider.'
    input.focus()
    return
  }
  const list = by[q.type]
  if (list.some((x) => x.key === key && (!x.alias || q.type !== 'item'))) return finish(false)
  if (q.type === 'item') {
    const choices = itemChoices(key)
    const typo = list.find((x) => !x.alias && near(key, x.key))
    if (!itemTerms.has(key) && typo) choices.splice(0, choices.length, typo)
    if (!choices.length) return retry()
    const [first, ...rest] = choices
    suggestion = { label: first.label, raw: input.value }
    $('tips').disabled = false
    $('tips').textContent = 'Vous vouliez dire « ' + first.label + ' » ? · Entrée pour confirmer'
    for (const alternative of rest) {
      const button = document.createElement('button')
      button.type = 'button'
      button.textContent = alternative.label
      button.onclick = () => {
        if (!live || !suggestion) return
        suggestion.label = alternative.label
        tryAnswer()
      }
      $('alternatives').append(button)
    }
    input.focus()
    input.select()
    return
  }
  const candidate =
    list.find((x) => !x.alias && near(key, x.key)) || list.find((x) => x.alias && near(key, x.key))
  if (!candidate) return finish(false)
  suggestion = { label: candidate.label, raw: input.value }
  $('tips').disabled = false
  $('tips').textContent = 'Vous vouliez dire « ' + candidate.label + ' » ? · Entrée pour confirmer'
  input.focus()
  input.select()
}
function retry() {
  clearHint()
  $('error').textContent = 'Mauvaise réponse'
  tone(158)
  $('answer').focus()
  $('answer').select()
}
function question() {
  let k = Math.floor(idx / 3),
    n = k + 1,
    q = deck[idx],
    max = n * 100
  if (idx % 3 === 0) life = max
  path(k)
  live = true
  suggestion = null
  stage.innerHTML =
    '<div class="combat"><div class="enemy">' +
    mob(k) +
    '<section><h2>' +
    names[k] +
    '</h2><div class="bar"><i id="hp" style="width:' +
    (life / max) * 100 +
    '%"></i></div><small id="health">' +
    life +
    ' / ' +
    max +
    ' PV · × ' +
    n +
    '</small></section><aside><small>' +
    (duel ? localName(player-1) : cooperative ? localName(idx%2) : net ? 'Classé' : 'Score') +
    '</small><div id="score">' +
    fmt(score) +
    ' pts</div></aside></div><section class="question"><div class="time" id="time"></div><div class="small">' +
    q.group +
    ' · ' +
    ((idx % 3) + 1) +
    '/3 · <span id="seconds">' +
    times[k] +
    ' s</span></div><h3 id="title"></h3><div id="area"><div class="response-row" role="group" aria-label="Ta réponse"><div class="field"><input id="answer" enterkeyhint="done" aria-label="Réponse" placeholder="' +
    { champ: 'Champion', item: 'Objet', rune: 'Rune', spell: 'Sort' }[q.type] +
    ' en FR ou EN…" maxlength="95" autocomplete="off" spellcheck="false"></div><button type="button" class="btn primary" id="validate">Valider ↵</button></div><div class="notice" aria-live="polite"><span id="error" class="bad"></span><button id="tips" type="button" disabled></button><div id="alternatives"></div></div><button class="skip" onclick="finish(true)">Passer la question</button></div></section></div>'
  $('title').textContent = q.t
  bindInput()
  deadline = Date.now() + times[k] * 1000
  timer = setInterval(() => {
    let left = Math.max(0, deadline - Date.now())
    $('seconds').textContent = Math.ceil(left / 1000) + ' s'
    $('time').style.width = (100 * left) / (times[k] * 1000) + '%'
    if (!left) finish(true)
  }, 60)
}
function match(v, q) {
  let a = norm(v)
  if (!a) return
  let all = by[q.type],
    hits = all.filter((x) => x.key === a)

  return hits.find((x) => q.a.includes(x.id))?.id
}
function finish(skip) {
  if(roomUI)return submitRemote(skip)
  if(arc)return arcadeFinish(skip)
  if (!live) return
  let q = deck[idx],
    k = Math.floor(idx / 3),
    n = k + 1,
    timeout = Date.now() >= deadline,
    id = !skip && !timeout && match($('answer').value, q),
    pts = 0,
    dmg = 0,
    kill = false
  if (!skip && !timeout && !id) return retry()
  live = false
  clearInterval(timer)
  suggestion = null
  if (id) {
    let key = q.t + '|' + entries[id][1],
      total = counts[q.t] || 0,
      seen = counts[key] || 0
    let pct = net ? damage(q, id) : damage(q, id, total, seen)
    pending.push([q.t, key])
    dmg = n * pct
    life = Math.max(0, life - dmg)
    kill = life === 0 && !kills[k]
    if (kill) kills[k] = true
    pts = dmg * n + (kill ? 100 * n : 0)
    score += pts
    $('score').textContent = fmt(score) + ' pts'
    $('hp').style.width = life / n + '%'
    $('health').textContent = life + ' / ' + 100 * n + ' PV · × ' + n
  }
  if (net) postAnswer(id || null)
  stats.push(!!id)
  tone(id ? (kill ? 990 : 660) : 158)
  $('area').innerHTML =
    '<div class="result ' +
    (id ? 'good' : 'bad') +
    '"><strong>' +
    (id
      ? (kill ? 'Élimination ! ' : 'Bonne réponse ! ') + '+' + fmt(pts) + ' pts'
      : timeout
        ? 'Temps écoulé'
        : skip
          ? 'Question passée'
          : 'Mauvaise réponse') +
    '</strong><p id="feedback"></p></div><button class="btn primary" id="nextQuestion" onclick="advance()">' +
    (idx === deck.length - 1
      ? duel && player === 1
        ? 'Joueur suivant'
        : 'Résultats'
      : idx % 3 === 2
        ? 'Monstre suivant'
        : 'Question suivante') +
    ' ↵</button>'
  $('feedback').textContent = id
    ? entries[id][1] + ' · ' + dmg + ' dégâts' + (kill ? ' · Bonus +' + 100 * n : '')
    : 'Réponse possible : ' + entries[q.a[0]][1]
}
document.addEventListener('keydown', (e) => {
  if (e.defaultPrevented || e.isComposing || e.repeat || dialog.open || live || !active) return
  if (e.key !== 'Enter' && e.code !== 'NumpadEnter') return
  if (!document.getElementById('nextQuestion')) return
  if (e.target.closest?.('button') && e.target.id !== 'nextQuestion') return
  e.preventDefault()
  advance()
})
function advance() {
  if(!active)return
  if(arc)return arcadeNext()
  if (live || busy) return
  if (net && net.wait) return waitAnswer()
  if (++idx < deck.length) {
    nextTurn()
    return
  }

  results.push({ score, hits: stats.filter(Boolean).length, k: kills.filter(Boolean).length })
  if (duel && player === 1) {
    player++
    handoff()
    return
  }
  const earnedXP=recordAscent(results[0])
  active = false
  path(names.length)
  for (let pair of pending) for (let key of pair) counts[key] = (counts[key] || 0) + 1
  save('counts', counts)
  let scores = results.map((r) => r.score)
  best = Math.max(best, ...scores)
  save('best24', best)
  storeSoloScore(score)
  records.unshift({
    date: new Date().toLocaleDateString('fr-FR'),
    mode: net ? net.mode : duel ? 'Duel · 24' : cooperative ? 'Duo · 24' : 'Solo · 24',
    scores,
  })
  save('runs', records.slice(0, 20))
  let title = cooperative
    ? 'Équipe · ' + fmt(score) + ' pts'
    : duel
      ? scores[0] === scores[1]
        ? 'Égalité !'
        : 'Victoire de ' + localName(scores[0] > scores[1] ? 0 : 1)
      : fmt(score) + ' points'
  stage.innerHTML =
    '<div class="panel"><div class="small">Ascension terminée</div><h2>' +
    title +
    '</h2>' + earnedXP +
    results
      .map(
        (r, j) =>
          '<div class="line">' +
          (duel ? localName(j) + ' · ' : '') +
          r.hits +
          '/24 réponses justes · ' +
          r.k +
          '/8 monstres vaincus <strong>' +
          fmt(r.score) +
          ' pts</strong></div>',
      )
      .join('') +
    '<div class="actions"><button class="btn" onclick="home()">Accueil</button><button class="btn primary" onclick="rematch()">Rejouer</button></div><div id="netResult" aria-live="polite"></div></div>'
  if (net) showResults()
}
for (let i = 0; i < 42; i++)
  $('sparks').innerHTML +=
    '<i style="left:' +
    Math.random() * 100 +
    '%;top:' +
    (52 + Math.random() * 52) +
    '%;animation-delay:-' +
    Math.random() * 9 +
    's"></i>'

function bindInput(){
  $('answer').oninput = clearHint
  $('tips').onclick = tryAnswer
  $('validate').onclick = tryAnswer
  $('answer').onkeydown = (e) => {
    if (e.isComposing) return
    if (e.key === 'Enter' || e.code === 'NumpadEnter') {
      e.preventDefault()
      if (!e.repeat) tryAnswer()
      return
    }
    if (
      (e.key === 'Tab' || e.key === 'ArrowRight') &&
      suggestion &&
      $('answer').value !== suggestion.label &&
      !e.shiftKey
    ) {
      e.preventDefault()
      complete()
    }
  }
  $('answer').focus({ preventScroll: true })
}
