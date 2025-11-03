
/* 100-ENGLISH v3.2 — SPA with chat frontend ready for API proxy.
   To enable AI: set API_URL constant below to your server endpoint that proxies the AI (keeps API keys secret).
*/

const API_URL = ''; // <-- PUT your server URL here, e.g. https://my-replit-app.repl.co/ask

const state = { lang: 'en', words: [{"en": "apple", "ru": "яблоко", "kz": "алма"}, {"en": "book", "ru": "книга", "kz": "кітап"}, {"en": "school", "ru": "школа", "kz": "мектеп"}, {"en": "sun", "ru": "солнце", "kz": "күн"}, {"en": "moon", "ru": "луна", "kz": "ай"}, {"en": "water", "ru": "вода", "kz": "су"}, {"en": "food", "ru": "еда", "kz": "тамақ"}, {"en": "friend", "ru": "друг", "kz": "дос"}, {"en": "family", "ru": "семья", "kz": "отбасы"}, {"en": "house", "ru": "дом", "kz": "үй"}, {"en": "car", "ru": "машина", "kz": "автомобиль"}, {"en": "road", "ru": "дорога", "kz": "жол"}, {"en": "tree", "ru": "дерево", "kz": "ағаш"}, {"en": "flower", "ru": "цветок", "kz": "гүл"}, {"en": "bird", "ru": "птица", "kz": "құс"}, {"en": "cat", "ru": "кот", "kz": "мысық"}, {"en": "dog", "ru": "собака", "kz": "ит"}, {"en": "fish", "ru": "рыба", "kz": "балық"}, {"en": "chair", "ru": "стул", "kz": "орындық"}, {"en": "table", "ru": "стол", "kz": "үстел"}, {"en": "pen", "ru": "ручка", "kz": "қалам"}, {"en": "pencil", "ru": "карандаш", "kz": "қарындаш"}, {"en": "paper", "ru": "бумага", "kz": "қағаз"}, {"en": "window", "ru": "окно", "kz": "терезе"}, {"en": "door", "ru": "дверь", "kz": "есік"}, {"en": "city", "ru": "город", "kz": "қала"}, {"en": "village", "ru": "деревня", "kz": "ауыл"}, {"en": "teacher", "ru": "учитель", "kz": "мұғалім"}, {"en": "student", "ru": "ученик", "kz": "оқушы"}, {"en": "boy", "ru": "мальчик", "kz": "ұл"}, {"en": "girl", "ru": "девочка", "kz": "қыз"}, {"en": "baby", "ru": "младенец", "kz": "сәбі"}, {"en": "mother", "ru": "мать", "kz": "ана"}, {"en": "father", "ru": "отец", "kz": "әке"}, {"en": "brother", "ru": "брат", "kz": "аға/інілес"}, {"en": "sister", "ru": "сестра", "kz": "әпке/қарындас"}, {"en": "bread", "ru": "хлеб", "kz": "нан"}, {"en": "milk", "ru": "молоко", "kz": "сүт"}, {"en": "egg", "ru": "яйцо", "kz": "жұмыртқа"}, {"en": "cheese", "ru": "сыр", "kz": "ірімшік"}, {"en": "butter", "ru": "масло", "kz": "май"}, {"en": "knife", "ru": "нож", "kz": "пышақ"}, {"en": "fork", "ru": "вилка", "kz": "шанышқы"}, {"en": "spoon", "ru": "ложка", "kz": "қасық"}, {"en": "cup", "ru": "чашка", "kz": "кесе"}, {"en": "glass", "ru": "стакан", "kz": "шынаяқ"}, {"en": "bottle", "ru": "бутылка", "kz": "бутылка"}, {"en": "clock", "ru": "часы", "kz": "сағат"}, {"en": "time", "ru": "время", "kz": "уақыт"}, {"en": "day", "ru": "день", "kz": "күн"}, {"en": "night", "ru": "ночь", "kz": "түн"}, {"en": "morning", "ru": "утро", "kz": "таң"}, {"en": "evening", "ru": "вечер", "kz": "кеш"}, {"en": "cold", "ru": "холодный", "kz": "суық"}, {"en": "hot", "ru": "горячий", "kz": "ыстық"}, {"en": "happy", "ru": "счастливый", "kz": "бақытты"}, {"en": "sad", "ru": "грустный", "kz": "қайғылы"}, {"en": "angry", "ru": "сердитый", "kz": "ашулы"}, {"en": "love", "ru": "любовь", "kz": "махаббат"}, {"en": "like", "ru": "нравится", "kz": "ұнайды"}, {"en": "want", "ru": "хотеть", "kz": "қалау"}, {"en": "need", "ru": "нуждаться", "kz": "қажет"}, {"en": "go", "ru": "идти", "kz": "бару"}, {"en": "come", "ru": "приходить", "kz": "келу"}, {"en": "see", "ru": "видеть", "kz": "көру"}, {"en": "hear", "ru": "слышать", "kz": "тыңдау"}, {"en": "speak", "ru": "говорить", "kz": "сөйлеу"}, {"en": "read", "ru": "читать", "kz": "оқу"}, {"en": "write", "ru": "писать", "kz": "жазу"}, {"en": "play", "ru": "играть", "kz": "ойнау"}, {"en": "run", "ru": "бежать", "kz": "жүгіру"}, {"en": "walk", "ru": "ходить", "kz": "жүру"}, {"en": "sleep", "ru": "спать", "kz": "ұйықтау"}, {"en": "wake", "ru": "просыпаться", "kz": "ояну"}, {"en": "open", "ru": "открыть", "kz": "ашу"}, {"en": "close", "ru": "закрыть", "kz": "жабу"}, {"en": "buy", "ru": "покупать", "kz": "сатып алу"}, {"en": "sell", "ru": "продавать", "kz": "сату"}, {"en": "pay", "ru": "платить", "kz": "төлеу"}, {"en": "work", "ru": "работать", "kz": "жұмыс істеу"}, {"en": "study", "ru": "учиться", "kz": "үйрену"}, {"en": "schoolbag", "ru": "ранец", "kz": "портфель"}, {"en": "computer", "ru": "компьютер", "kz": "компьютер"}, {"en": "phone", "ru": "телефон", "kz": "ұялы телефон"}, {"en": "internet", "ru": "интернет", "kz": "интернет"}, {"en": "money", "ru": "деньги", "kz": "ақша"}, {"en": "market", "ru": "рынок", "kz": "нарық"}, {"en": "park", "ru": "парк", "kz": "паркі"}, {"en": "garden", "ru": "сад", "kz": "бақ"}, {"en": "river", "ru": "река", "kz": "өзен"}, {"en": "sea", "ru": "море", "kz": "теңіз"}, {"en": "mountain", "ru": "гора", "kz": "тау"}, {"en": "island", "ru": "остров", "kz": "арал"}, {"en": "picture", "ru": "картина", "kz": "сурет"}, {"en": "song", "ru": "песня", "kz": "ән"}, {"en": "movie", "ru": "фильм", "kz": "фильм"}, {"en": "game", "ru": "игра", "kz": "ойын"}, {"en": "color", "ru": "цвет", "kz": "түс"}, {"en": "black", "ru": "чёрный", "kz": "қара"}, {"en": "white", "ru": "белый", "kz": "ақ"}, {"en": "red", "ru": "красный", "kz": "қызыл"}, {"en": "blue", "ru": "синий", "kz": "көк"}, {"en": "green", "ru": "зелёный", "kz": "жасыл"}], shown: 0, perPage: 20 };

const I18N = {
  "en":{
    "home":"Home","words":"100 Words","bot":"Foxy (AI)","games":"Games","tag":"Learn English with Foxy",
    "greeting":"Hi! I'm Foxy — welcome to 100-ENGLISH 🎉",
    "heroText":"Learn 100 essential English words, chat with Foxy (AI) and play fun mini-games. Choose your language above.",
    "startBtn":"Start — 100 words","playGames":"Play Games 🎮","about_title":"About this site",
    "about_text":"100-ENGLISH — a friendly project to learn 100 useful English words, practice with a bot and play simple games. Designed for school projects.",
    "bot_welcome":"Hello — ask me about English! (mock chat)","game1_desc":"Choose the right translation.","game2_desc":"Type the correct translation.","game3_desc":"Choose the matching word for the emoji.",
    "loadMore":"Load more","noWords":"No words found","hint":"Open the menu (☰) — choose 100 words, Foxy (AI) or Games."
  },
  "ru":{
    "home":"Главная","words":"100 слов","bot":"Фокси (ИИ)","games":"Игры","tag":"Учите английский с Фокси",
    "greeting":"Привет! Я Фокси — добро пожаловать в 100-ENGLISH 🎉",
    "heroText":"Учите 100 самых важных слов, общайтесь с Фокси (ИИ) и играйте в мини-игры. Выберите язык выше.",
    "startBtn":"Начать — 100 слов","playGames":"Игры 🎮","about_title":"О сайте",
    "about_text":"100-ENGLISH — дружный проект, чтобы выучить 100 полезных английских слов, потренироваться с ботом и поиграть. Подходит для школьных проектов.",
    "bot_welcome":"Привет — спрашивай меня про английский! (имитация чата)","game1_desc":"Выбери правильный перевод.","game2_desc":"Напиши правильный перевод.","game3_desc":"Выбери слово, соответствующее смайлику.",
    "loadMore":"Загрузить ещё","noWords":"Слова не найдены","hint":"Открой меню (☰) — выбери 100 слов, Фокси (ИИ) или Игры."
  },
  "kk":{
    "home":"Басты бет","words":"100 сөз","bot":"Фокси (ИИ)","games":"Ойындар","tag":"Foxy-пен ағылшын үйреніңіз",
    "greeting":"Сәлем! Мен Фокси — 100-ENGLISH сайтына қош келдіңіз 🎉",
    "heroText":"100 маңызды ағылшын сөздерін үйреніңіз, Фокси (ИИ) менен сөйлесіңіз және мини-ойындар ойнаңыз. Тілді таңдаңыз.",
    "startBtn":"Бастау — 100 сөз","playGames":"Ойындар 🎮","about_title":"Сайт туралы",
    "about_text":"100-ENGLISH — 100 пайдалы ағылшын сөзін үйрететін дос жоба, ботпен жаттығып, ойын ойнауға болады. Мектеп жобаларына жарайды.",
    "bot_welcome":"Сәлем — ағылшын туралы сұрақ қойыңыз! (чат имитациясы)","game1_desc":"Дұрыс аудармасын таңдаңыз.","game2_desc":"Дұрыс аудармасын жазыңыз.","game3_desc":"Эмодзиға сәйкес сөзді таңдаңыз.",
    "loadMore":"Тағы жүктеу","noWords":"Сөздер табылмады","hint":"Мәзірді ашыңыз (☰) — 100 сөзді, Фокси (ИИ) немесе Ойындарды таңдаңыз."
  }
};

function el(q){return document.querySelector(q)}
function els(q){return Array.from(document.querySelectorAll(q))}

document.addEventListener('DOMContentLoaded', ()=>{
  el('#menuBtn').addEventListener('click', ()=> toggleMenu());
  els('.tabBtn').forEach(b=> b.addEventListener('click', (e)=> { goToTab(b.dataset.tab); toggleMenu(false); }));
  el('#closeMenu').addEventListener('click', ()=> toggleMenu(false));
  el('#langSelect').value = state.lang;
  el('#langSelect').addEventListener('change', (e)=> { state.lang = e.target.value; applyI18n(); renderWords(true); });
  if(el('#shuffleWords')) el('#shuffleWords').addEventListener('click', ()=> { state.words = shuffle(state.words); state.shown = 0; renderWords(); });
  if(el('#loadMore')) el('#loadMore').addEventListener('click', ()=> { state.shown += state.perPage; renderWords(); });
  if(el('#searchWord')) el('#searchWord').addEventListener('input', ()=> renderWords(true));
  els('.startGame').forEach(b=> b.addEventListener('click', ()=> startGame(parseInt(b.dataset.game))));
  if(el('#sendMsg')) el('#sendMsg').addEventListener('click', sendChat);
  if(el('#userMsg')) el('#userMsg').addEventListener('keydown', e=> { if(e.key==='Enter') sendChat(); });
  applyI18n();
  renderWords(true);
  checkApiConnectivity();
});

function toggleMenu(show){
  const menu = el('#sideMenu');
  if(show === true) { menu.style.display='block'; menu.setAttribute('aria-hidden','false'); }
  else if(show === false) { menu.style.display='none'; menu.setAttribute('aria-hidden','true'); }
  else { const visible = menu.style.display==='block'; menu.style.display = visible ? 'none' : 'block'; menu.setAttribute('aria-hidden', visible ? 'true' : 'false'); }
}

function goToTab(tab){
  els('.tab').forEach(t=> t.classList.remove('active'));
  const node = el('#'+tab);
  if(node) node.classList.add('active');
  window.scrollTo({top:0, behavior:'smooth'});
  // close menu on navigation
  toggleMenu(false);
}

function applyI18n(){
  const L = state.lang;
  document.querySelectorAll('[data-i18n]').forEach(node=> {
    const key = node.getAttribute('data-i18n');
    if(I18N[L] && I18N[L][key]) node.textContent = I18N[L][key];
  });
  if(el('#greeting')) el('#greeting').textContent = I18N[L].greeting;
  if(el('#heroText')) el('#heroText').textContent = I18N[L].heroText;
  if(el('#aboutText')) el('#aboutText').textContent = I18N[L].about_text;
  if(el('#loadMore')) el('#loadMore').textContent = I18N[L].loadMore;
  const hint = document.querySelector('.hint small');
  if(hint) hint.textContent = I18N[L].hint;
  const chatWelcome = el('#chatArea') ? el('#chatArea').querySelector('.bot') : null;
  if(chatWelcome) chatWelcome.textContent = I18N[L].bot_welcome;
  els('.gameCard p').forEach((p,i)=>{ const k=['game1_desc','game2_desc','game3_desc'][i]; p.textContent = I18N[L][k]; });
}

function renderWords(reset=false){
  const list = el('#wordsList');
  if(!list) return;
  const q = (el('#searchWord')? el('#searchWord').value.trim().toLowerCase() : '');
  let arr = state.words.slice();
  if(q) arr = arr.filter(w=> w.en.includes(q) || (w.ru && w.ru.includes(q)) || (w.kz && w.kz.includes(q)));
  if(reset) state.shown = 0;
  const start = state.shown || 0;
  const end = Math.min(start + state.perPage, arr.length);
  list.innerHTML = '';
  if(arr.length===0){ list.innerHTML = `<div class='empty'>${I18N[state.lang].noWords}</div>`; return; }
  for(let i=start;i<end;i++){
    const w = arr[i];
    const div = document.createElement('div');
    div.className = 'wordCard';
    const trans = (state.lang==='en') ? '—' : (state.lang==='ru' ? w.ru : w.kz) || '—';
    div.innerHTML = `<div class="eng">${escapeHtml(w.en)}</div><div class="trans">${escapeHtml(trans)}</div>`;
    list.appendChild(div);
  }
}

function shuffle(a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]] } return a; }
function escapeHtml(s){ return String(s).replace(/[&<>"']/g, m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"}[m])); }

/* Chat frontend + API proxy calls */
async 
function checkApiConnectivity(){
  // replaced: we render chat status button instead of raw status text
  renderChatStatus();
  return false;
}

function appendChat(type, text){
  const area = el('#chatArea');
  if(!area) return;
  const d = document.createElement('div');
  d.className = 'chatMessage ' + (type==='bot'?'bot':'user');
  d.textContent = text;
  area.appendChild(d);
  area.scrollTop = area.scrollHeight;
}

function sendChat(){
  const input = el('#userMsg'); if(!input) return; const text = input.value.trim(); if(!text) return; appendChat('user', text); input.value=''; handleUserMessage(text);
}
      appendChat('bot', I18N[state.lang].bot_welcome);
    }, 800);
    return;
  }
  try{
    const res = await fetch(API_URL, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({message: text, lang: state.lang})});
    const data = await res.json();
    // Expecting { reply: "text" } or similar - handle common shapes
    let reply = '';
    if(data.reply) reply = data.reply;
    else if(data.choices && data.choices[0] && data.choices[0].message) reply = data.choices[0].message.content;
    else if(typeof data === 'string') reply = data;
    else reply = JSON.stringify(data).slice(0,400);
    // remove thinking message
    const area = el('#chatArea'); if(area) { const msgs = area.querySelectorAll('.chatMessage.bot'); if(msgs.length) msgs[msgs.length-1].remove(); }
    appendChat('bot', reply);
  }catch(err){
    const area = el('#chatArea'); if(area) { const msgs = area.querySelectorAll('.chatMessage.bot'); if(msgs.length) msgs[msgs.length-1].remove(); }
    appendChat('bot', '⚠️ ' + (state.lang==='en' ? 'AI error' : (state.lang==='ru' ? 'Ошибка ИИ' : 'ИИ қатесі')));
  }
}

/* Games (same as before) */
function startGame(id){ goToTab('games'); const area=el('#gameArea'); area.innerHTML=''; if(id===1) playMultiple(area); else if(id===2) playWrite(area); else playEmoji(area); }
function getRandom(n){ const arr=shuffle(state.words.slice()); return arr.slice(0,n); }
function playMultiple(container){
  const qs=getRandom(10); let i=0,score=0;
  const render = ()=>{
    container.innerHTML=''; const q=qs[i]; const card=document.createElement('div');
    card.innerHTML=`<h3>Q ${i+1} / ${qs.length}</h3><p>How to translate <strong>${q.en}</strong>?</p>`;
    const opts=[q[state.lang==='ru'?'ru':'kz'] || q.en];
    while(opts.length<3){ const p=state.words[Math.floor(Math.random()*state.words.length)]; const val = p[state.lang==='ru'?'ru':'kz']||p.en; if(!opts.includes(val)) opts.push(val); }
    shuffle(opts);
    opts.forEach(o=>{ const b=document.createElement('button'); b.className='primary'; b.style.display='block'; b.style.margin='8px 0'; b.textContent=o; b.addEventListener('click', ()=>{ if(o === (q[state.lang==='ru'?'ru':'kz']||q.en)) score++; i++; if(i<qs.length) render(); else container.innerHTML=`<h3>Result</h3><p>${score} / ${qs.length}</p><button class='primary' onclick='startGame(1)'>Play again</button>`; }); card.appendChild(b); });
    container.appendChild(card);
  }; render();
}
function playWrite(container){
  const qs=getRandom(10); let i=0,score=0;
  const render = ()=>{
    container.innerHTML=''; const q=qs[i]; const card=document.createElement('div');
    card.innerHTML = `<h3>Q ${i+1}</h3><p>Write translation for <strong>${q.en}</strong>:</p><input id='ans' placeholder='Type here' /><div style='margin-top:8px'><button class='primary' id='chk'>Check</button></div>`;
    card.querySelector('#chk').addEventListener('click', ()=>{ const val = card.querySelector('#ans').value.trim().toLowerCase(); if(val && val === ((q[state.lang==='ru'?'ru':'kz']||'').toLowerCase())) score++; i++; if(i<qs.length) render(); else container.innerHTML=`<h3>Result</h3><p>${score} / ${qs.length}</p><button class='primary' onclick='startGame(2)'>Play again</button>`; });
    container.appendChild(card);
  }; render();
}
function playEmoji(container){
  const pool = [{emoji:'👧',en:'girl'},{emoji:'🏠',en:'house'},{emoji:'🍎',en:'apple'},{emoji:'🐶',en:'dog'},{emoji:'📚',en:'book'},{emoji:'☂️',en:'umbrella'},{emoji:'🍇',en:'grapes'},{emoji:'🍰',en:'cake'},{emoji:'🚗',en:'car'},{emoji:'🌞',en:'sun'}];
  const qs = shuffle(pool).slice(0,5); let i=0, score=0;
  const render = ()=>{
    container.innerHTML=''; const q=qs[i]; const card=document.createElement('div');
    card.innerHTML = `<h3>Q ${i+1}</h3><p style="font-size:48px">${q.emoji}</p>`;
    const opts = shuffle([q.en, ...getRandom(2).map(x=>x.en)]);
    opts.forEach(o=>{ const b=document.createElement('button'); b.className='primary'; b.textContent = o; b.addEventListener('click', ()=>{ if(o===q.en){ score++; appendChat('bot', 'Correct!'); } else { appendChat('bot','Wrong — correct: '+q.en); } i++; if(i<qs.length) render(); else { container.innerHTML = '<h3>Score: '+score+' / '+qs.length+'</h3><button class="primary startGame" data-game="3" onclick="startGame(3)">Play again</button>'; } }); card.appendChild(b); });
    container.appendChild(card);
  };
  render();
}
,{emoji:'🏠',en:'house'},{emoji:'🍎',en:'apple'},{emoji:'🐶',en:'dog'},{emoji:'📚',en:'book'}];
  const qs = shuffle(pool).slice(0,5); let i=0,score=0;
  const render = ()=>{
    container.innerHTML=''; const q=qs[i]; const card=document.createElement('div');
    card.innerHTML = `<h3>Q ${i+1}</h3><p style='font-size:48px'>${q.emoji}</p>`;
    const opts = shuffle([q.en, ...getRandom(2).map(x=>x.en)]);
    opts.forEach(o=>{ const b=document.createElement('button'); b.className='primary'; b.style.display='block'; b.style.margin='8px 0'; b.textContent = state.lang==='en' ? o : (state.words.find(w=>w.en===o)||{})[state.lang==='ru'?'ru':'kz']||o; b.addEventListener('click', ()=>{ if(o===q.en) score++; i++; if(i<qs.length) render(); else container.innerHTML=`<h3>Result</h3><p>${score} / ${qs.length}</p><button class='primary' onclick='startGame(3)'>Play again</button>`; }); card.appendChild(b); });
    container.appendChild(card);
  }; render();
}


function renderChatStatus(){
  const status = el('#chatStatus');
  if(!status) return;
  status.innerHTML = '';
  const btn = document.createElement('a');
  btn.className = 'chatAiButton';
  btn.href = 'https://poe.com/Foxy-Helper';
  btn.target = '_blank';
  const txt = {
    en: 'Foxy-AI 🦊 Talk to me and let\'s learn English together!',
    ru: 'Фокси-ИИ 🦊  Поговори со мной и давай учить английский вместе!',
    kz: 'Фокси-ИИ 🦊  Менімен сөйлесіп, ағылшын тілін бірге үйренейік!'
  };
  btn.textContent = txt[state.lang] || txt.en;
  status.appendChild(btn);
}


const SCRIPTED_RESPONSES = {
  tenses: {
    en: 'Tenses in English: Present Simple, Past Simple, Future Simple, Present Continuous, Present Perfect. Example: I eat, I ate, I will eat.',
    ru: 'Времена в английском: Present Simple, Past Simple, Future Simple, Present Continuous, Present Perfect.',
    kz: 'Ағылшын шақтары: Present Simple, Past Simple, Future Simple, Present Continuous, Present Perfect.'
  },
  months: {
    en: 'Months: January, February, March, April, May, June, July, August, September, October, November, December.',
    ru: 'Months: January, February, March, April, May, June, July, August, September, October, November, December.',
    kz: 'Months: January, February, March, April, May, June, July, August, September, October, November, December.'
  },
  colors: {
    en: 'Colors: red, blue, green, yellow, orange, purple, black, white, brown, pink.',
    ru: 'Colors: red, blue, green, yellow, orange, purple, black, white, brown, pink.',
    kz: 'Colors: red, blue, green, yellow, orange, purple, black, white, brown, pink.'
  },
  lessons: {
    en: 'Lessons: Start with greetings, basic words, numbers, colors, and short sentences. Practice daily!',
    ru: 'Lessons: Start with greetings, basic words, numbers, colors, and short sentences.',
    kz: 'Lessons: Start with greetings, basic words, numbers, colors, and short sentences.'
  }
};

function handleUserMessage(text){
  const t = (text||'').toLowerCase();
  let key = null;
  if(t.includes('tenses')||t.includes('times')||t.includes('врем')||t.includes('шақ')) key='tenses';
  else if(t.includes('months')||t.includes('месяц')) key='months';
  else if(t.includes('colors')||t.includes('цвет')||t.includes('түс')) key='colors';
  else if(t.includes('lessons')||t.includes('урок')||t.includes('сабақ')) key='lessons';
  if(key){
    const resp = SCRIPTED_RESPONSES[key][state.lang] || SCRIPTED_RESPONSES[key].en;
    appendChat('bot', resp);
  } else {
    const dflt = {en:"I didn't understand. Try: tenses, months, colors, lessons.", ru:'Я не понял. Попробуй: времена, месяцы, цвета, уроки.', kz:'Түсінбедім. Пробуй: tenses, months, colors, lessons.'};
    appendChat('bot', dflt[state.lang] || dflt.en);
  }
}

function openBotTab(){ showTab('bot'); setTimeout(()=>{ const chatArea = el('#chatArea'); if(chatArea){ chatArea.innerHTML=''; const welcome = { en: "Hi, I'm Foxy!🦊 Say: tenses, months, colors, lessons and I will give you information! Let's learn English together.", ru: 'привет, я Фокси!🦊 Скажи: времена, месяцы, цвета, уроки и я дам тебе информацию! Давай учить вместе английский', kz: 'Сәлем! Мен Фокси🦊 Айт: times, months, colors, lessons және мен мәлімет беремін!' }; appendChat('bot', welcome[state.lang]||welcome.en);} },150); }
