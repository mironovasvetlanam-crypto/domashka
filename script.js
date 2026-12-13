// ===================== ДАННЫЕ =====================
const THEMES = {
  animals: { title: '🐾 Животные', words: [
    { en: 'cat', ru: 'кошка', emoji: '🐱', phrase: 'The cat is sleeping.', tr: 'Кошка спит.' },
    { en: 'dog', ru: 'собака', emoji: '🐶', phrase: 'The dog is running.', tr: 'Собака бежит.' },
    { en: 'bird', ru: 'птица', emoji: '🐦', phrase: 'The bird is singing.', tr: 'Птица поёт.' },
    { en: 'fish', ru: 'рыба', emoji: '🐟', phrase: 'The fish is swimming.', tr: 'Рыба плывёт.' },
    { en: 'rabbit', ru: 'кролик', emoji: '🐰', phrase: 'The rabbit is jumping.', tr: 'Кролик прыгает.' },
    { en: 'horse', ru: 'лошадь', emoji: '🐴', phrase: 'The horse is fast.', tr: 'Лошадь быстрая.' },
    { en: 'cow', ru: 'корова', emoji: '🐮', phrase: 'The cow gives milk.', tr: 'Корова даёт молоко.' },
    { en: 'fox', ru: 'лиса', emoji: '🦊', phrase: 'The fox is red.', tr: 'Лиса рыжая.' },
    { en: 'bear', ru: 'медведь', emoji: '🐻', phrase: 'The bear is big.', tr: 'Медведь большой.' },
    { en: 'frog', ru: 'жаба', emoji: '🐸', phrase: 'The frog is green.', tr: 'Жаба зеленая.' }
  ]},
  food: { title: '🍎 Еда', words: [
    { en: 'apple', ru: 'яблоко', emoji: '🍎', phrase: 'I eat an apple.', tr: 'Я ем яблоко.' },
    { en: 'bread', ru: 'хлеб', emoji: '🍞', phrase: 'The bread is fresh.', tr: 'Хлеб свежий.' },
    { en: 'cake', ru: 'торт', emoji: '🎂', phrase: 'The cake is sweet.', tr: 'Торт сладкий.' },
    { en: 'milk', ru: 'молоко', emoji: '🥛', phrase: 'I drink milk.', tr: 'Я пью молоко.' },
    { en: 'cheese', ru: 'сыр', emoji: '🧀', phrase: 'The cheese is yellow.', tr: 'Сыр жёлтый.' },
    { en: 'water', ru: 'вода', emoji: '💧', phrase: 'I drink water.', tr: 'Я пью воду.' },
    { en: 'juice', ru: 'сок', emoji: '🧃', phrase: 'I like juice.', tr: 'Я люблю сок.' },
    { en: 'pizza', ru: 'пицца', emoji: '🍕', phrase: 'The pizza is hot.', tr: 'Пицца горячая.' },
    { en: 'ice cream', ru: 'мороженое', emoji: '🍦', phrase: 'I eat ice cream.', tr: 'Я ем мороженое.' }
  ]},
  family: { title: '👨‍👩‍👧‍👦 Семья', words: [
    { en: 'mother', ru: 'мама', emoji: '👩', phrase: 'My mother is kind.', tr: 'Моя мама добрая.' },
    { en: 'father', ru: 'папа', emoji: '👨', phrase: 'My father is strong.', tr: 'Мой папа сильный.' },
    { en: 'sister', ru: 'сестра', emoji: '👧', phrase: 'My sister is small.', tr: 'Моя сестра маленькая.' },
    { en: 'brother', ru: 'брат', emoji: '👦', phrase: 'My brother is funny.', tr: 'Мой брат смешной.' },
    { en: 'grandmother', ru: 'бабушка', emoji: '👵', phrase: 'My grandmother is nice.', tr: 'Моя бабушка хорошая.' },
    { en: 'grandfather', ru: 'дедушка', emoji: '👴', phrase: 'My grandfather is wise.', tr: 'Мой дедушка мудрый.' },
    { en: 'aunt', ru: 'тётя', emoji: '👩‍🦰', phrase: 'My aunt is here.', tr: 'Моя тётя здесь.' },
    { en: 'uncle', ru: 'дядя', emoji: '👨‍🦱', phrase: 'My uncle is tall.', tr: 'Мой дядя высокий.' }
  ]},
  school: { title: '🏫 Школа', words: [
    { en: 'pen', ru: 'ручка', emoji: '🖊️', phrase: 'I have a pen.', tr: 'У меня есть ручка.' },
    { en: 'pencil', ru: 'карандаш', emoji: '✏️', phrase: 'I need a pencil.', tr: 'Мне нужен карандаш.' },
    { en: 'book', ru: 'книга', emoji: '📖', phrase: 'I read a book.', tr: 'Я читаю книгу.' },
    { en: 'bag', ru: 'портфель', emoji: '🎒', phrase: 'My bag is heavy.', tr: 'Мой портфель тяжелый.' },
    { en: 'ruler', ru: 'линейка', emoji: '📏', phrase: 'The ruler is long.', tr: 'Линейка длинная.' },
    { en: 'desk', ru: 'стол', emoji: '🪑', phrase: 'The desk is clean.', tr: 'Стол чистый.' }
  ]},
  body: { title: '🧑 Тело', words: [
    { en: 'head', ru: 'голова', emoji: '👤', phrase: 'My head hurts.', tr: 'У меня болит голова.' },
    { en: 'eyes', ru: 'глаза', emoji: '👀', phrase: 'I have blue eyes.', tr: 'У меня голубые глаза.' },
    { en: 'nose', ru: 'нос', emoji: '👃', phrase: 'My nose is small.', tr: 'Мой нос маленький.' },
    { en: 'mouth', ru: 'рот', emoji: '👄', phrase: 'Open your mouth.', tr: 'Открой рот.' },
    { en: 'ears', ru: 'уши', emoji: '👂', phrase: 'I have two ears.', tr: 'У меня два уха.' },
    { en: 'arms', ru: 'руки', emoji: '💪', phrase: 'My arms are strong.', tr: 'Мои руки сильные.' },
    { en: 'legs', ru: 'ноги', emoji: '🦵', phrase: 'My legs are long.', tr: 'Мои ноги длинные.' }
  ]},
  colors: { title: '🎨 Цвета', words: [
    { en: 'red', ru: 'красный', emoji: '🔴', phrase: 'The apple is red.', tr: 'Яблоко красное.' },
    { en: 'blue', ru: 'синий', emoji: '🔵', phrase: 'The sky is blue.', tr: 'Небо синее.' },
    { en: 'green', ru: 'зеленый', emoji: '🟢', phrase: 'The grass is green.', tr: 'Трава зеленая.' },
    { en: 'yellow', ru: 'желтый', emoji: '🟡', phrase: 'The sun is yellow.', tr: 'Солнце желтое.' },
    { en: 'black', ru: 'черный', emoji: '⚫', phrase: 'The cat is black.', tr: 'Кошка черная.' },
    { en: 'white', ru: 'белый', emoji: '⚪', phrase: 'The snow is white.', tr: 'Снег белый.' },
    { en: 'orange', ru: 'оранжевый', emoji: '🟠', phrase: 'The orange is orange.', tr: 'Апельсин оранжевый.' },
    { en: 'pink', ru: 'розовый', emoji: '🌸', phrase: 'The flower is pink.', tr: 'Цветок розовый.' }
  ]}
};

const RU_WORDS = [
  'МАМА', 'ПАПА', 'КОТ', 'ДОМ', 'ЛЕС', 'СЫР', 'РАК', 'ЛУК', 'МЯЧ', 'СТОЛ', 
  'СТУЛ', 'ОКНО', 'РЫБА', 'РУКА', 'НОГА', 'ЗИМА', 'ВЕСНА', 'ЛЕТО', 'ОСЕНЬ',
  'СОК', 'НОС', 'РОТ', 'САД', 'ДУБ', 'ЕЛЬ', 'МОРЕ', 'ПОЛЕ', 'ГОРА', 'РЕКА',
  'КОЗА', 'ОВЦА', 'ЛИСА', 'ВОЛК', 'ЗАЯЦ', 'ЁЖИК', 'ПТИЦА', 'ГНЕЗДО', 'ЛИСТ',
  'МА', 'МО', 'МУ', 'МЫ', 'МИ', 'ПА', 'ПО', 'ПУ', 'ПЫ', 'ПИ',
  'БА', 'БО', 'БУ', 'БЫ', 'БИ', 'ДА', 'ДО', 'ДУ', 'ДЫ', 'ДИ',
  'КА', 'КО', 'КУ', 'КЫ', 'КИ', 'ЛА', 'ЛО', 'ЛУ', 'ЛЫ', 'ЛИ'
];

const MODES = [
  { id: 'cards', title: '📖 Карточки' }, { id: 'build', title: '🧩 Собери слово' },
  { id: 'write', title: '✍️ Напиши по памяти' }, { id: 'match', title: '🎴 Найди пару' },
  { id: 'audio', title: '🎧 Читаем' }
];

// ===================== СОСТОЯНИЕ =====================
let currentGrade = null;
let currentTheme = 'animals';
let mode = 'cards';

let savedProgress = {};
try { savedProgress = JSON.parse(localStorage.getItem('domashka_progress')) || {}; } catch (e) {}

const learnedByTheme = {};
const wrongByTheme = {};
Object.keys(THEMES).forEach(k => {
  if (savedProgress[k]) {
    // Очищаем от старых слов, которых больше нет в теме
    const validWords = THEMES[k].words.map(w => w.en);
    const savedWords = (savedProgress[k].learned || []).filter(w => validWords.includes(w));
    learnedByTheme[k] = new Set(savedWords);
    wrongByTheme[k] = savedProgress[k].wrong || 0;
  } else { learnedByTheme[k] = new Set(); wrongByTheme[k] = 0; }
});

function saveProgress() {
  const toSave = {};
  Object.keys(THEMES).forEach(k => { toSave[k] = { learned: [...learnedByTheme[k]], wrong: wrongByTheme[k] }; });
  try { localStorage.setItem('domashka_progress', JSON.stringify(toSave)); } catch (e) {}
}

const panel = document.getElementById('panel');
const words = () => THEMES[currentTheme].words;
const learned = () => learnedByTheme[currentTheme];

function checkThemeComplete() {
  if (learned().size === words().length) {
    confetti(); setTimeout(confetti, 500);
    return true;
  }
  return false;
}

function updProgress() {
  const total = words().length, done = learned().size;
  document.getElementById('pcount').textContent = done;
  document.getElementById('ptotal').textContent = total;
  document.getElementById('perrors').textContent = wrongByTheme[currentTheme] || 0;
  document.getElementById('barFill').style.width = (total ? done / total * 100 : 0) + '%';
  saveProgress(); 
}
function addWrong() { wrongByTheme[currentTheme] = (wrongByTheme[currentTheme] || 0) + 1; updProgress(); }

function ding() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [523, 659, 784].forEach((f, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = f; o.connect(g); g.connect(ctx.destination);
      g.gain.setValueAtTime(0.12, ctx.currentTime + i * 0.09); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.09 + 0.25);
      o.start(ctx.currentTime + i * 0.09); o.stop(ctx.currentTime + i * 0.09 + 0.3);
    });
  } catch (e) {}
}

function confetti() {
  const em = ['🎉', '✨', '⭐', '🐾', '🌟'];
  for (let i = 0; i < 16; i++) {
    const c = document.createElement('div'); c.className = 'confetti'; c.textContent = em[Math.floor(Math.random() * em.length)];
    c.style.left = (Math.random() * 95) + 'vw'; c.style.top = '-30px'; c.style.animationDelay = (Math.random() * 0.5) + 's';
    document.body.appendChild(c); setTimeout(() => c.remove(), 2400);
  }
}

// ===================== ОЗВУЧКА =====================
const PREFERRED_VOICES = ['Google US English', 'Microsoft Zira - English (United States)', 'Samantha', 'Alex'];
function getEnglishVoices() { return window.speechSynthesis ? window.speechSynthesis.getVoices().filter(v => /^en(-|_)/i.test(v.lang)) : []; }
function pickBestVoice(enVoices) { for (const name of PREFERRED_VOICES) { const v = enVoices.find(v => v.name === name); if (v) return v; } return enVoices[0] || null; }
function fillVoiceSelect() {
  const sel = document.getElementById('voiceSelect'); if (!sel) return;
  if (!('speechSynthesis' in window)) { sel.innerHTML = '<option>Не поддерживается</option>'; return; }
  const all = window.speechSynthesis.getVoices(), en = getEnglishVoices();
  if (all.length === 0) { sel.innerHTML = '<option>Загрузка…</option>'; return; }
  if (en.length === 0) { sel.innerHTML = '<option>Нет англ. голосов</option>'; return; }
  const savedVoiceName = localStorage.getItem('tts_voice_name');
  const target = (savedVoiceName ? en.find(v => v.name === savedVoiceName) : null) || pickBestVoice(en);
  sel.innerHTML = '';
  en.forEach(v => { const opt = document.createElement('option'); opt.value = v.name; opt.textContent = v.name; if (target && v.name === target.name) opt.selected = true; sel.appendChild(opt); });
}
function getSelectedVoice() { const sel = document.getElementById('voiceSelect'); return sel ? window.speechSynthesis.getVoices().find(v => v.name === sel.value) : null; }
function speak(text, el) {
  if (!('speechSynthesis' in window)) return;
  try {
    if (window.speechSynthesis.speaking) window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.rate = 0.85; u.pitch = 1;
    const isRussian = /[а-яА-Я]/.test(text), voices = window.speechSynthesis.getVoices();
    if (isRussian) {
      u.lang = 'ru-RU'; const ruVoice = voices.find(v => v.lang.startsWith('ru')); if (ruVoice) u.voice = ruVoice;
    } else {
      const voice = getSelectedVoice() || pickBestVoice(getEnglishVoices()); if (voice) { u.voice = voice; u.lang = voice.lang; } else { u.lang = 'en-US'; }
    }
    if (el) { el.classList.add('speaking'); u.onend = () => el.classList.remove('speaking'); }
    window.speechSynthesis.speak(u);
  } catch (e) {}
}
function initVoices() { fillVoiceSelect(); if ('speechSynthesis' in window) window.speechSynthesis.onvoiceschanged = fillVoiceSelect; }

// ===================== НАВИГАЦИЯ =====================
function goHome() { showScreen('gradeScreen'); }
function selectGrade(grade) { currentGrade = grade; showSubjectScreen(grade); }
function showScreen(id) { document.querySelectorAll('.screen').forEach(s => s.style.display = 'none'); document.getElementById(id).style.display = 'block'; }

function showSubjectScreen(grade) {
  showScreen('subjectScreen');
  const container = document.getElementById('subjectsContainer'); container.innerHTML = '';
  if (grade === 1) {
    container.innerHTML = `
      <button class="menu-btn" onclick="showMath1()">🔢 Математика</button>
      <button class="menu-btn" onclick="showRussianReading()">📖 Чтение</button>
      <button class="menu-btn" onclick="showPropisiScreen()" style="grid-column: span 2;">✍️ Прописи</button>
    `;
  } else {
    container.innerHTML = `
      <button class="menu-btn" onclick="showThemes()">🇬🇧 Английский</button>
      <button class="menu-btn" onclick="showMath4()">🔢 Математика</button>
    `;
  }
}

function showMath1() {
  showScreen('mathScreen');
  document.getElementById('math1Menu').style.display = 'block';
  document.getElementById('math4Block').style.display = 'none';
  document.getElementById('sostavScreen').style.display = 'none';
  document.getElementById('sravniScreen').style.display = 'none';
}
function backToMath1Menu() { showMath1(); }

function showMath4() {
  showScreen('mathScreen');
  document.getElementById('math1Menu').style.display = 'none';
  document.getElementById('math4Block').style.display = 'block';
  document.getElementById('sostavScreen').style.display = 'none';
  document.getElementById('sravniScreen').style.display = 'none';
  buildAllTable(); showMathScreen('alltable');
}

function showRussianReading() { showScreen('readingScreen'); startReadingGame(); }

function showPropisiScreen() {
  showScreen('propisiScreen');
  renderPropisi(0);
  document.querySelectorAll('.propisi-tab').forEach((t, i) => {
    t.classList.toggle('active', i === 0);
    t.onclick = () => { document.querySelectorAll('.propisi-tab').forEach(x => x.classList.remove('active')); t.classList.add('active'); renderPropisi(i); };
  });
}

// ===================== АНГЛИЙСКИЙ =====================
function showThemes() {
  showScreen('englishThemesScreen');
  const container = document.getElementById('themesContainer'); container.innerHTML = '';
  Object.entries(THEMES).forEach(([key, t]) => {
    const btn = document.createElement('button'); btn.className = 'menu-btn'; btn.textContent = t.title;
    btn.onclick = () => { currentTheme = key; showModes(); };
    container.appendChild(btn);
  });
}

function showModes() {
  showScreen('englishModesScreen');
  const container = document.getElementById('modesContainer'); container.innerHTML = '';
  MODES.forEach(m => {
    const btn = document.createElement('button'); btn.className = 'menu-btn'; btn.textContent = m.title;
    btn.onclick = () => { 
      mode = m.id; document.getElementById('englishHeaderTitle').textContent = THEMES[currentTheme].title;
      showScreen('appScreen'); updProgress(); render(); 
    };
    container.appendChild(btn);
  });
}

function render() {
  if (mode === 'cards') renderCards();
  if (mode === 'build') renderBuild(0);
  if (mode === 'write') renderWrite(0);
  if (mode === 'match') renderMatch();
  if (mode === 'audio') renderAudio();
}

// Функция для экрана "Тема пройдена"
function renderCompleteScreen(nextAction) {
  panel.innerHTML = `
    <div class="big-emoji">🏆</div>
    <div class="word" style="color:#2e7d32; margin-top:20px;">Тема пройдена!</div>
    <div class="translate">Ты выучил все слова в этой теме.</div>
    <button class="btn" onclick="showModes()">Выбрать другой тренажер</button>
    <button class="btn orange" onclick="${nextAction}">Ещё раз</button>
  `;
}

function exampleBlockHtml() { return '<div class="example-card" id="phraseBox"><div class="example-title">📝 Пример</div><div class="example-text"></div><div class="example-tr"></div><button class="example-btn">🔊 Прослушать фразу</button></div>'; }

function renderCards() {
  const list = words();
  panel.innerHTML = '<div class="hint-line">🔊 Нажми на картинку, чтобы услышать.</div>';
  list.forEach(w => {
    const card = document.createElement('div'); card.className = 'card-item';
    const phraseHtml = w.phrase ? '<div class="card-phrase"><div class="phrase-text">' + w.phrase + '</div><button class="phrase-btn">🔊</button></div>' : '';
    card.innerHTML = '<div class="emoji-img">' + w.emoji + '</div><div class="word">' + w.en + '</div><div class="details" style="display:none"><div class="translate">' + w.ru + (w.tr ? ' — ' + w.tr : '') + '</div>' + phraseHtml + '</div>';
    card.querySelector('.emoji-img').addEventListener('click', (e) => { e.stopPropagation(); speak(w.en, e.target); });
    const pb = card.querySelector('.phrase-btn'); if (pb) pb.addEventListener('click', (e) => { e.stopPropagation(); speak(w.phrase, e.target); });
    card.addEventListener('click', () => { const d = card.querySelector('.details'); d.style.display = d.style.display === 'none' ? 'block' : 'none'; });
    panel.appendChild(card);
  });
}

function renderBuild(idx) {
  if (learned().size === words().length) { renderCompleteScreen('renderBuild(0)'); return; }
  const list = words(), w = list[idx], target = w.en;
  panel.innerHTML = '<div class="hint-line">Собери слово: «' + w.ru + '»</div><div class="big-emoji">' + w.emoji + '</div><div class="slots" id="slots"></div><div class="letters" id="letters"></div><div class="msg" id="msg"></div>' + exampleBlockHtml();
  const slotsBox = panel.querySelector('#slots'), lbox = panel.querySelector('#letters'), msg = panel.querySelector('#msg');
  const slots = [];
  for (let i = 0; i < target.length; i++) { const s = document.createElement('div'); s.className = 'slot'; slotsBox.appendChild(s); slots.push(s); }
  let pos = 0;
  const pool = target.split('').sort(() => Math.random() - 0.5);
  pool.forEach(ch => {
    const c = document.createElement('button'); c.className = 'chip'; c.textContent = ch;
    c.onclick = () => {
      if (ch === target[pos]) {
        c.classList.add('used'); slots[pos].textContent = ch; pos++;
        if (pos === target.length) { 
          msg.className = 'msg good'; msg.textContent = '🎉 Правильно!'; ding(); confetti(); speak(w.en); 
          learned().add(w.en); updProgress(); 
          if (!checkThemeComplete()) setTimeout(()=>renderBuild((idx+1)%list.length), 1500);
          else setTimeout(()=>renderCompleteScreen('renderBuild(0)'), 1500);
        }
      } else { c.classList.add('wrong'); msg.className = 'msg bad'; msg.textContent = 'Ой!'; addWrong(); setTimeout(() => c.classList.remove('wrong'), 350); }
    };
    lbox.appendChild(c);
  });
}

function renderWrite(idx) {
  if (learned().size === words().length) { renderCompleteScreen('renderWrite(0)'); return; }
  const list = words(), w = list[idx];
  panel.innerHTML = '<div class="hint-line">Напиши по-английски: «' + w.ru + '»</div><div class="big-emoji">' + w.emoji + '</div><input class="type" id="inp" autocomplete="off"><div class="msg" id="msg"></div>' + exampleBlockHtml();
  const inp = panel.querySelector('#inp'), msg = panel.querySelector('#msg');
  inp.focus(); inp.onkeydown = (e) => { if (e.key === 'Enter') check(); };
  function check() {
    if (inp.value.trim().toLowerCase() === w.en) {
      msg.className = 'msg good'; msg.textContent = '🎉 Отлично!'; ding(); confetti(); speak(w.en); 
      learned().add(w.en); updProgress(); 
      if (!checkThemeComplete()) setTimeout(()=>renderWrite((idx+1)%list.length), 1500);
      else setTimeout(()=>renderCompleteScreen('renderWrite(0)'), 1500);
    } else { msg.className = 'msg bad'; msg.textContent = 'Почти!'; addWrong(); inp.classList.add('wrong'); setTimeout(() => inp.classList.remove('wrong'), 400); }
  }
  const btn = document.createElement('button'); btn.className='btn'; btn.textContent='Проверить'; btn.onclick=check; panel.appendChild(btn);
}

function renderMatch() {
  const list = words();
  panel.innerHTML = '<div class="hint-line">Найди пары!</div><div class="match-grid" id="mg"></div>';
  const mg = panel.querySelector('#mg');
  let sel1 = null, sel2 = null, done = 0;
  const en = list.map((w,i)=>({txt:w.en,id:i,lang:'en'})).sort(()=>Math.random()-0.5);
  const ru = list.map((w,i)=>({txt:w.ru,id:i,lang:'ru'})).sort(()=>Math.random()-0.5);
  function mk(d) {
    const c = document.createElement('button'); c.className='mcard'; c.textContent=d.txt; c.dataset.id=d.id; c.dataset.lang=d.lang;
    c.onclick = () => {
      if (c.classList.contains('done')) return;
      if (d.lang === 'en') { mg.querySelectorAll('[data-lang="en"]').forEach(x=>x.classList.remove('sel')); c.classList.add('sel'); sel1 = c; speak(d.txt); }
      else { mg.querySelectorAll('[data-lang="ru"]').forEach(x=>x.classList.remove('sel')); c.classList.add('sel'); sel2 = c; }
      if (sel1 && sel2) {
        if (sel1.dataset.id === sel2.dataset.id) { 
          sel1.classList.add('done'); sel2.classList.add('done'); sel1=sel2=null; done++; ding(); learned().add(list[d.id].en); updProgress(); 
          if(done === list.length) setTimeout(()=>renderCompleteScreen('renderMatch()'), 1000);
        }
        else { addWrong(); setTimeout(()=>{sel1.classList.remove('sel'); sel2.classList.remove('sel'); sel1=sel2=null;},500); }
      }
    };
    return c;
  }
  for(let i=0; i<list.length; i++) { mg.appendChild(mk(en[i])); mg.appendChild(mk(ru[i])); }
}

function renderAudio() {
  if (learned().size === words().length) { renderCompleteScreen('renderAudio()'); return; }
  const list = words();
  const target = list[Math.floor(Math.random() * list.length)];
  let opts = [target];
  while (opts.length < 3) { const f = list[Math.floor(Math.random() * list.length)]; if (!opts.find(o => o.en === f.en)) opts.push(f); }
  opts.sort(() => Math.random() - 0.5);

  panel.innerHTML = '<div class="hint-line">Прочитай слово и выбери правильную карточку:</div><div class="word" style="font-size:48px; margin:20px 0;">' + target.en + '</div><div class="audio-grid" id="audioOpts"></div><div class="msg" id="msg"></div>';
  const container = panel.querySelector('#audioOpts'), msg = panel.querySelector('#msg');
  let answered = false;

  opts.forEach(o => {
    const card = document.createElement('div'); card.className = 'audio-card';
    card.innerHTML = `<button class="audio-sound-btn" type="button">🔊</button><div class="audio-card-text">Выбрать</div>`;
    const soundBtn = card.querySelector('.audio-sound-btn');
    soundBtn.onclick = (e) => { e.stopPropagation(); speak(o.en, soundBtn); };
    card.onclick = () => {
      if (answered) return;
      if (o.en === target.en) {
        answered = true; card.classList.add('correct'); msg.className = 'msg good'; msg.textContent = '🎉 Верно!';
        ding(); learned().add(target.en); updProgress(); 
        if (!checkThemeComplete()) setTimeout(() => { if (mode === 'audio') renderAudio(); }, 1500);
        else setTimeout(()=>renderCompleteScreen('renderAudio()'), 1500);
      } else { card.classList.add('wrong'); msg.className = 'msg bad'; msg.textContent = 'Нет, послушай еще раз.'; addWrong(); setTimeout(() => card.classList.remove('wrong'), 500); }
    };
    container.appendChild(card);
  });
}

// ===================== РУССКОЕ ЧТЕНИЕ =====================
function startReadingGame() {
  const opts = document.getElementById('readingOptions'), msg = document.getElementById('readingMsg'), play = document.getElementById('playRussianWord');
  opts.innerHTML = ''; msg.textContent = '';
  const shuf = [...RU_WORDS].sort(() => Math.random() - 0.5);
  const target = shuf[0], options = shuf.slice(0, 3).sort(() => Math.random() - 0.5);
  setTimeout(() => speak(target, play), 300); play.onclick = () => speak(target, play);
  let answered = false;
  options.forEach(w => {
    const b = document.createElement('button'); b.className = 'reading-btn'; b.textContent = w;
    b.onclick = () => {
      if (answered) return;
      if (w === target) { answered = true; b.classList.add('correct'); msg.className = 'msg good'; msg.textContent = '🎉 Правильно!'; ding(); confetti(); setTimeout(startReadingGame, 1500); }
      else { b.classList.add('wrong'); msg.className = 'msg bad'; msg.textContent = 'Ой, не это. Послушай еще!'; setTimeout(() => b.classList.remove('wrong'), 500); }
    };
    opts.appendChild(b);
  });
}

// ===================== ПРОПИСИ =====================
function renderPropisi(typeIndex) {
  const grid = document.getElementById('propisiGrid'); grid.innerHTML = '';
  const caps = 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ'.split('');
  const lower = 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя'.split('');
  const digits = ['0','1','2','3','4','5','6','7','8','9'];
  if (typeIndex === 0) { digits.forEach(d => { const el = document.createElement('div'); el.className = 'propisi-item'; el.textContent = d; grid.appendChild(el); }); }
  else if (typeIndex === 1) { caps.forEach(c => { const el = document.createElement('div'); el.className = 'propisi-item propisi-cursive'; el.textContent = c; grid.appendChild(el); }); }
  else if (typeIndex === 2) { lower.forEach(c => { const el = document.createElement('div'); el.className = 'propisi-item propisi-cursive'; el.textContent = c; grid.appendChild(el); }); }
  else if (typeIndex === 3) { for (let i = 0; i < caps.length; i++) { const el = document.createElement('div'); el.className = 'propisi-item propisi-cursive'; el.textContent = caps[i] + ' ' + lower[i]; grid.appendChild(el); } }
}

// ===================== МАТЕМАТИКА 1 КЛАСС =====================
let sostavScore = 0, sostavQIdx = 0, sostavTargetNum = 5;

function startSostav() {
  document.getElementById('math1Menu').style.display = 'none';
  document.getElementById('sostavScreen').style.display = 'block';
  sostavScore = 0; sostavQIdx = 0; document.getElementById('sostavScoreText').textContent = '0';
  nextSostavTask();
}

function nextSostavTask() {
  sostavQIdx++; document.getElementById('sostavProgress').textContent = sostavQIdx;
  document.getElementById('sostavMsg').textContent = ''; document.getElementById('sostavPraise').classList.remove('show');
  const nums = [5, 6, 7, 8, 9]; sostavTargetNum = nums[Math.floor(Math.random() * nums.length)];
  document.getElementById('sostavTarget').textContent = sostavTargetNum;
  const correctPairs = [];
  for (let i = 0; i <= sostavTargetNum; i++) { if (i <= 9 && (sostavTargetNum - i) <= 9) correctPairs.push([i, sostavTargetNum - i]); }
  const selectedCorrect = correctPairs.sort(() => Math.random() - 0.5).slice(0, 4);
  const wrongPairs = [];
  while (wrongPairs.length < 3) { const a = Math.floor(Math.random() * 8) + 1; const b = Math.floor(Math.random() * 8) + 1; if (a + b !== sostavTargetNum) wrongPairs.push([a, b]); }
  const allOptions = [...selectedCorrect, ...wrongPairs].sort(() => Math.random() - 0.5);
  const container = document.getElementById('sostavOptions'); container.innerHTML = '';
  allOptions.forEach(([a, b]) => {
    const label = document.createElement('label'); label.className = 'sostav-item';
    label.innerHTML = `<input type="checkbox" value="${a}+${b}"> ${a} + ${b}`;
    const cb = label.querySelector('input'); cb.onchange = () => { label.classList.toggle('selected', cb.checked); };
    container.appendChild(label);
  });
  document.getElementById('sostavCheckBtn').onclick = () => {
    const checkboxes = container.querySelectorAll('input[type="checkbox"]');
    let allCorrect = true;
    checkboxes.forEach(cb => { const [a, b] = cb.value.split('+').map(Number); if (cb.checked !== (a + b === sostavTargetNum)) allCorrect = false; });
    const msg = document.getElementById('sostavMsg');
    if (allCorrect) {
      msg.className = 'msg good'; msg.textContent = '🎉 Верно!'; ding(); sostavScore++;
      document.getElementById('sostavScoreText').textContent = sostavScore;
      if ([5, 7, 10].includes(sostavScore)) {
        const praise = document.getElementById('sostavPraise'); praise.textContent = sostavScore === 10 ? '🏆 Просто молодчина!' : (sostavScore === 7 ? '🌟 Умница!' : '👍 Молодец!');
        praise.classList.add('show'); if (sostavScore === 10) confetti();
      }
      setTimeout(nextSostavTask, 1500);
    } else { msg.className = 'msg bad'; msg.textContent = 'Есть ошибки! Проверь ещё раз.'; }
  };
}

let sravniAnswer = '';
function startSravni() {
  document.getElementById('math1Menu').style.display = 'none';
  document.getElementById('sravniScreen').style.display = 'block';
  document.getElementById('sravniMsg').textContent = ''; generateSravni();
}
function generateSravni() {
  const type = Math.random() > 0.5; let left, right;
  if (type) { left = Math.floor(Math.random() * 10) + 1; right = Math.floor(Math.random() * 10) + 1; document.getElementById('sravniTask').textContent = `${left} ? ${right}`; sravniAnswer = left < right ? '<' : (left > right ? '>' : '='); }
  else {
    const a = Math.floor(Math.random() * 5) + 1, b = Math.floor(Math.random() * 5) + 1, sum = a + b; left = Math.floor(Math.random() * 10) + 1;
    if (Math.random() > 0.5) { document.getElementById('sravniTask').textContent = `${left} ? ${a} + ${b}`; sravniAnswer = left < sum ? '<' : (left > sum ? '>' : '='); }
    else { document.getElementById('sravniTask').textContent = `${a} + ${b} ? ${left}`; sravniAnswer = sum < left ? '<' : (sum > left ? '>' : '='); }
  }
}
function checkSravni(sign) {
  const msg = document.getElementById('sravniMsg');
  if (sign === sravniAnswer) { msg.className = 'msg good'; msg.textContent = '🎉 Верно!'; ding(); confetti(); setTimeout(() => { generateSravni(); msg.textContent = ''; }, 1500); }
  else { msg.className = 'msg bad'; msg.textContent = 'Ой, не правильно.'; setTimeout(() => { msg.textContent = ''; }, 1500); }
}

// ===================== МАТЕМАТИКА 4 КЛАСС =====================
let mathOp = 'mul', mathLvl = 2, mathMode = 'train';
let mathAns = 0, mathScore = 0, mathQIdx = 0, mathIsAns = false;
const M_SIZE = 10;

(function initMathLevels() {
  const grid = document.getElementById('mathLevelGrid');
  for (let i = 2; i <= 9; i++) { const b = document.createElement('button'); b.className = 'math-level-btn' + (i === 2 ? ' selected' : ''); b.textContent = i; b.onclick = () => { mathLvl = i; document.querySelectorAll('.math-level-btn').forEach(x => x.classList.remove('selected')); b.classList.add('selected'); }; grid.appendChild(b); }
})();

function showMathScreen(n) {
  document.getElementById('mathAllTableScreen').style.display = n === 'alltable' ? 'block' : 'none';
  document.getElementById('mathStartScreen').style.display = n === 'levels' ? 'block' : 'none';
  document.getElementById('mathGameScreen').style.display = n === 'game' ? 'block' : 'none';
  document.getElementById('mathResultScreen').style.display = n === 'result' ? 'block' : 'none';
  document.getElementById('mathMatchScreen').style.display = n === 'match' ? 'block' : 'none';
}
function buildAllTable() {
  const box = document.getElementById('mathAllTableGrid'); box.innerHTML = '';
  for (let l = 2; l <= 9; l++) {
    let html = '<div class="math-all-col"><div class="math-all-col-title">на ' + l + '</div>';
    for (let i = 1; i <= 10; i++) { if (mathOp === 'mul') html += '<div class="math-all-row">' + l + ' × ' + i + ' = <b>' + (l * i) + '</b></div>'; else html += '<div class="math-all-row">' + (l * i) + ' ÷ ' + l + ' = <b>' + i + '</b></div>'; }
    box.innerHTML += html + '</div>';
  }
}
function startMathGame() { mathScore = 0; mathQIdx = 0; document.getElementById('mathScoreText').textContent = '0'; showMathScreen('game'); genMathTask(); }
function genMathTask() {
  mathIsAns = false; document.getElementById('mathPraise').classList.remove('show');
  document.getElementById('mathProgressText').textContent = mathQIdx + 1;
  const m = Math.floor(Math.random() * 10) + 1; const isMiss = Math.random() < 0.3; let q = '';
  if (mathOp === 'mul') {
    if (!isMiss) { mathAns = mathLvl * m; q = mathLvl + ' × ' + m + ' = ?'; }
    else if (Math.random() < 0.5) { mathAns = mathLvl; q = '? × ' + m + ' = ' + (mathLvl * m); }
    else { mathAns = m; q = mathLvl + ' × ? = ' + (mathLvl * m); }
  } else {
    if (!isMiss) { mathAns = m; q = (mathLvl * m) + ' ÷ ' + mathLvl + ' = ?'; }
    else { mathAns = mathLvl; q = (mathLvl * m) + ' ÷ ? = ' + m; }
  }
  document.getElementById('mathTaskDisplay').textContent = q;
  let opts = [mathAns]; while (opts.length < 4) { let f = Math.floor(Math.random() * 10) + 1; if (!opts.includes(f)) opts.push(f); }
  opts.sort(() => Math.random() - 0.5);
  const c = document.getElementById('mathOptionsContainer'); c.innerHTML = '';
  opts.forEach(o => { const b = document.createElement('button'); b.className = 'math-option-btn'; b.textContent = o; b.onclick = () => checkMathAns(o, b); c.appendChild(b); });
}
function checkMathAns(u, b) {
  if (mathIsAns) return; mathIsAns = true;
  if (u === mathAns) {
    b.classList.add('correct'); mathScore++; document.getElementById('mathScoreText').textContent = mathScore; ding();
    if ([5, 7, 10].includes(mathScore)) { const el = document.getElementById('mathPraise'); el.textContent = mathScore === 10 ? '🏆 Просто молодчина!' : (mathScore === 7 ? '🌟 Умница!' : '👍 Молодец!'); el.classList.add('show'); if(mathScore === 10) confetti(); }
    setTimeout(nextMath, 1000);
  } else { b.classList.add('wrong'); document.querySelectorAll('.math-option-btn').forEach(x => { if (parseInt(x.textContent) === mathAns) x.classList.add('correct'); }); setTimeout(nextMath, 1600); }
}
function nextMath() { mathQIdx++; if (mathQIdx >= M_SIZE) showMathResult(); else genMathTask(); }
function showMathResult() {
  const c = mathScore; let e, t;
  if (c === 10) { e = '🏆'; t = 'Просто молодчина!'; } else if (c >= 7) { e = '🌟'; t = 'Умница!'; } else if (c >= 5) { e = '👍'; t = 'Молодец!'; } else { e = '💪'; t = 'Хорошая попытка!'; }
  document.getElementById('mathResultEmoji').textContent = e; document.getElementById('mathResultTitle').textContent = t;
  document.getElementById('mathResultScore').textContent = 'Правильно ' + c + ' из 10.'; showMathScreen('result'); if (c >= 7) confetti();
}

// ВОЗВРАЩАЕМ НАЙДИ ПАРУ В МАТЕМАТИКУ
function startMathMatch() {
  const mg = document.getElementById('mathMatchGrid'); const msg = document.getElementById('mathMatchMsg');
  mg.innerHTML = ''; msg.textContent = '';
  let selLeft = null, selRight = null, done = 0;
  const pairs = [], usedAnswers = new Set();
  
  while (pairs.length < 5) {
    const lvl = Math.floor(Math.random() * 8) + 2, mult = Math.floor(Math.random() * 10) + 1;
    let expr, ans;
    if (mathOp === 'mul') { expr = lvl + ' × ' + mult; ans = lvl * mult; }
    else { expr = (lvl * mult) + ' ÷ ' + lvl; ans = mult; }
    if (!usedAnswers.has(ans)) { usedAnswers.add(ans); pairs.push({ expr, ans, id: pairs.length }); }
  }
  const leftCol = pairs.map(p => ({ txt: p.expr, id: p.id, lang: 'en' })).sort(() => Math.random() - 0.5);
  const rightCol = pairs.map(p => ({ txt: p.ans.toString(), id: p.id, lang: 'ru' })).sort(() => Math.random() - 0.5);

  function makeCard(data) {
    const c = document.createElement('button'); c.className = 'mcard'; c.textContent = data.txt;
    c.dataset.id = data.id; c.dataset.lang = data.lang;
    c.onclick = () => {
      if (c.classList.contains('done')) return;
      if (data.lang === 'en') { mg.querySelectorAll('[data-lang="en"]').forEach(x => x.classList.remove('sel')); c.classList.add('sel'); selLeft = c; }
      else { mg.querySelectorAll('[data-lang="ru"]').forEach(x => x.classList.remove('sel')); c.classList.add('sel'); selRight = c; }
      if (selLeft && selRight) {
        if (selLeft.dataset.id === selRight.dataset.id) {
          selLeft.classList.add('done'); selRight.classList.add('done'); selLeft.classList.remove('sel'); selRight.classList.remove('sel'); selLeft = selRight = null;
          done++; ding();
          if (done === 5) { msg.className = 'msg good'; msg.textContent = '🏆 Все пары найдены! Ты супер!'; confetti(); }
        } else {
          msg.className = 'msg bad'; msg.textContent = 'Не эта пара, попробуй ещё!';
          setTimeout(() => { if (selLeft) selLeft.classList.remove('sel'); if (selRight) selRight.classList.remove('sel'); selLeft = selRight = null; }, 500);
        }
      }
    };
    return c;
  }
  for (let i = 0; i < 5; i++) { mg.appendChild(makeCard(leftCol[i])); mg.appendChild(makeCard(rightCol[i])); }
}

// ===================== ЗАПУСК =====================
document.getElementById('testVoice').onclick = () => { localStorage.setItem('tts_voice_name', document.getElementById('voiceSelect').value); speak('cat, dog'); };
document.getElementById('voiceSelect').onchange = () => { localStorage.setItem('tts_voice_name', document.getElementById('voiceSelect').value); speak('bird'); };

document.querySelectorAll('.math-toggle-btn[data-op]').forEach(btn => { btn.onclick = () => { mathOp = btn.dataset.op; document.querySelectorAll('.math-toggle-btn[data-op]').forEach(b => b.classList.remove('active')); btn.classList.add('active'); buildAllTable(); }; });
document.querySelectorAll('.math-toggle-btn[data-mode]').forEach(btn => { btn.onclick = () => { mathMode = btn.dataset.mode; document.querySelectorAll('.math-toggle-btn[data-mode]').forEach(b => b.classList.remove('active')); btn.classList.add('active'); document.getElementById('mathStartBtn').textContent = mathMode === 'train' ? 'Начать тренировку' : 'Начать игру'; }; });

document.getElementById('mathAllStartBtn').onclick = () => showMathScreen('levels');
document.getElementById('mathLevelsBackToTable').onclick = () => showMathScreen('alltable');
document.getElementById('mathStartBtn').onclick = () => { 
  if (mathMode === 'train') startMathGame(); 
  else { startMathMatch(); showMathScreen('match'); } 
};
document.getElementById('mathGameAbort').onclick = () => showMathScreen('levels');
document.getElementById('mathRestartBtn').onclick = startMathGame;
document.getElementById('mathResultBackBtn').onclick = () => showMathScreen('levels');
document.getElementById('mathMatchBackBtn').onclick = () => showMathScreen('levels');

initVoices();
showScreen('gradeScreen');
