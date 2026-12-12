const THEMES = {
  animals: {
    title: '🐾 Животные',
    words: [
      { en: 'cat',    ru: 'кошка',   emoji: '🐱', phrase: 'The cat is sleeping.',   tr: 'Кошка спит.' },
      { en: 'dog',    ru: 'собака',  emoji: '🐶', phrase: 'The dog is running.',    tr: 'Собака бежит.' },
      { en: 'bird',   ru: 'птица',   emoji: '🐦', phrase: 'The bird is singing.',   tr: 'Птица поёт.' },
      { en: 'fish',   ru: 'рыба',    emoji: '🐟', phrase: 'The fish is swimming.',  tr: 'Рыба плывёт.' },
      { en: 'rabbit', ru: 'кролик',  emoji: '🐰', phrase: 'The rabbit is jumping.', tr: 'Кролик прыгает.' },
      { en: 'horse',  ru: 'лошадь',  emoji: '🐴', phrase: 'The horse is fast.',     tr: 'Лошадь быстрая.' }
    ]
  },
  food: {
    title: '🍎 Еда',
    words: [
      { en: 'apple',  ru: 'яблоко', emoji: '🍎', phrase: 'I eat an apple.',       tr: 'Я ем яблоко.' },
      { en: 'bread',  ru: 'хлеб',   emoji: '🍞', phrase: 'The bread is fresh.',   tr: 'Хлеб свежий.' },
      { en: 'cake',   ru: 'торт',   emoji: '🎂', phrase: 'The cake is sweet.',    tr: 'Торт сладкий.' },
      { en: 'milk',   ru: 'молоко', emoji: '🥛', phrase: 'I drink milk.',         tr: 'Я пью молоко.' },
      { en: 'cheese', ru: 'сыр',    emoji: '🧀', phrase: 'The cheese is yellow.', tr: 'Сыр жёлтый.' },
      { en: 'water',  ru: 'вода',   emoji: '💧', phrase: 'I drink water.',        tr: 'Я пью воду.' },
      { en: 'egg',    ru: 'яйцо',   emoji: '🥚', phrase: 'I eat an egg.',         tr: 'Я ем яйцо.' }
    ]
  },
  jobs: {
    title: '🧑‍🚀 Профессии',
    words: [
      { en: 'doctor',      ru: 'врач',      emoji: '👨‍⚕️', phrase: 'The doctor helps people.',    tr: 'Врач помогает людям.' },
      { en: 'teacher',     ru: 'учитель',   emoji: '👩‍🏫', phrase: 'The teacher works at school.', tr: 'Учитель работает в школе.' },
      { en: 'cook',        ru: 'повар',     emoji: '👨‍🍳', phrase: 'The cook makes food.',        tr: 'Повар готовит еду.' },
      { en: 'driver',      ru: 'водитель',  emoji: '🚗',   phrase: 'The driver drives a car.',    tr: 'Водитель водит машину.' },
      { en: 'pilot',       ru: 'пилот',     emoji: '✈️',   phrase: 'The pilot flies a plane.',    tr: 'Пилот управляет самолётом.' },
      { en: 'firefighter', ru: 'пожарный',  emoji: '🚒',   phrase: 'The firefighter is brave.',   tr: 'Пожарный смелый.' },
      { en: 'vet',         ru: 'ветеринар', emoji: '🧑‍⚕️🐈', phrase: 'I am a vet.',              tr: 'Я ветеринар.' }
    ]
  },
  colors: {
    title: '🎨 Цвета',
    words: [
      { en: 'red',    ru: 'красный', emoji: '🔴', phrase: 'The apple is red.',      tr: 'Яблоко красное.' },
      { en: 'blue',   ru: 'синий',   emoji: '🔵', phrase: 'The sky is blue.',       tr: 'Небо синее.' },
      { en: 'green',  ru: 'зеленый', emoji: '🟢', phrase: 'The grass is green.',    tr: 'Трава зеленая.' },
      { en: 'yellow', ru: 'желтый',  emoji: '🟡', phrase: 'The sun is yellow.',     tr: 'Солнце желтое.' },
      { en: 'black',  ru: 'черный',  emoji: '⚫', phrase: 'The cat is black.',      tr: 'Кошка черная.' },
      { en: 'white',  ru: 'белый',   emoji: '⚪', phrase: 'The snow is white.',     tr: 'Снег белый.' }
    ]
  },
  family: {
    title: '👨‍👩‍👧‍👦 Семья',
    words: [
      { en: 'mother',     ru: 'мама',     emoji: '👩', phrase: 'My mother is kind.',       tr: 'Моя мама добрая.' },
      { en: 'father',     ru: 'папа',     emoji: '👨', phrase: 'My father is strong.',     tr: 'Мой папа сильный.' },
      { en: 'sister',     ru: 'сестра',   emoji: '👧', phrase: 'My sister is small.',      tr: 'Моя сестра маленькая.' },
      { en: 'brother',    ru: 'брат',     emoji: '👦', phrase: 'My brother is funny.',     tr: 'Мой брат смешной.' },
      { en: 'grandmother',ru: 'бабушка',  emoji: '👵', phrase: 'My grandmother is nice.',  tr: 'Моя бабушка хорошая.' },
      { en: 'grandfather',ru: 'дедушка',  emoji: '👴', phrase: 'My grandfather is wise.',  tr: 'Мой дедушка мудрый.' }
    ]
  },
  num1: {
    title: '🔢 Числа 1-10',
    words: [
      { en: 'one',   ru: 'один',   emoji: '1️⃣', phrase: 'I have one cat.',   tr: 'У меня один кот.' },
      { en: 'two',   ru: 'два',    emoji: '2️⃣', phrase: 'I have two dogs.',  tr: 'У меня две собаки.' },
      { en: 'three', ru: 'три',    emoji: '3️⃣', phrase: 'I have three books.',tr: 'У меня три книги.' },
      { en: 'four',  ru: 'четыре', emoji: '4️⃣', phrase: 'I have four pens.', tr: 'У меня четыре ручки.' },
      { en: 'five',  ru: 'пять',   emoji: '5️⃣', phrase: 'I have five toys.', tr: 'У меня пять игрушек.' },
      { en: 'six',   ru: 'шесть',  emoji: '6️⃣', phrase: 'I have six eggs.',  tr: 'У меня шесть яиц.' },
      { en: 'seven', ru: 'семь',   emoji: '7️⃣', phrase: 'I have seven hats.', tr: 'У меня семь шляп.' },
      { en: 'eight', ru: 'восемь', emoji: '8️⃣', phrase: 'I have eight balls.',tr: 'У меня восемь мячей.' },
      { en: 'nine',  ru: 'девять', emoji: '9️⃣', phrase: 'I have nine cars.',  tr: 'У меня девять машин.' },
      { en: 'ten',   ru: 'десять', emoji: '🔟', phrase: 'I have ten fingers.',tr: 'У меня десять пальцев.' }
    ]
  },
  num2: {
    title: '🔢 Числа 11-20',
    words: [
      { en: 'eleven',    ru: 'одиннадцать', emoji: '1️⃣1️⃣', phrase: 'I see eleven birds.',    tr: 'Я вижу одиннадцать птиц.' },
      { en: 'twelve',    ru: 'двенадцать',  emoji: '1️⃣2️⃣', phrase: 'I see twelve stars.',    tr: 'Я вижу двенадцать звезд.' },
      { en: 'thirteen',  ru: 'тринадцать',  emoji: '1️⃣3️⃣', phrase: 'I see thirteen cats.',   tr: 'Я вижу тринадцать кошек.' },
      { en: 'fourteen',  ru: 'четырнадцать',emoji: '1️⃣4️⃣', phrase: 'I see fourteen dogs.',   tr: 'Я вижу четырнадцать собак.' },
      { en: 'fifteen',   ru: 'пятнадцать',  emoji: '1️⃣5️⃣', phrase: 'I see fifteen fish.',    tr: 'Я вижу пятнадцать рыб.' },
      { en: 'sixteen',   ru: 'шестнадцать', emoji: '1️⃣6️⃣', phrase: 'I see sixteen eggs.',    tr: 'Я вижу шестнадцать яиц.' },
      { en: 'seventeen', ru: 'семнадцать',  emoji: '1️⃣7️⃣', phrase: 'I see seventeen toys.',  tr: 'Я вижу семнадцать игрушек.' },
      { en: 'eighteen',  ru: 'восемнадцать',emoji: '1️⃣8️⃣', phrase: 'I see eighteen pens.',   tr: 'Я вижу восемнадцать ручек.' },
      { en: 'nineteen',  ru: 'девятнадцать',emoji: '1️⃣9️⃣', phrase: 'I see nineteen hats.',   tr: 'Я вижу девятнадцать шляп.' },
      { en: 'twenty',    ru: 'двадцать',    emoji: '2️⃣0️⃣', phrase: 'I see twenty cars.',     tr: 'Я вижу двадцать машин.' }
    ]
  },
  num3: {
    title: '🔢 Десятки',
    words: [
      { en: 'ten',   ru: 'десять',   emoji: '🔟', phrase: 'Ten is a good number.', tr: 'Десять — хорошее число.' },
      { en: 'twenty',ru: 'двадцать', emoji: '2️⃣0️⃣', phrase: 'I have twenty toys.', tr: 'У меня двадцать игрушек.' },
      { en: 'thirty',ru: 'тридцать', emoji: '3️⃣0️⃣', phrase: 'I have thirty books.', tr: 'У меня тридцать книг.' },
      { en: 'forty', ru: 'сорок',    emoji: '4️⃣0️⃣', phrase: 'I have forty pens.',  tr: 'У меня сорок ручек.' },
      { en: 'fifty', ru: 'пятьдесят',emoji: '5️⃣0️⃣', phrase: 'I have fifty hats.',  tr: 'У меня пятьдесят шляп.' },
      { en: 'sixty', ru: 'шестьдесят',emoji: '6️⃣0️⃣', phrase: 'I have sixty eggs.', tr: 'У меня шестьдесят яиц.' },
      { en: 'seventy',ru:'семьдесят',emoji: '7️⃣0️⃣', phrase: 'I have seventy cars.',tr: 'У меня семьдесят машин.' },
      { en: 'eighty',ru: 'восемьдесят',emoji:'8️⃣0️⃣', phrase: 'I have eighty balls.',tr: 'У меня восемьдесят мячей.' },
      { en: 'ninety',ru: 'девяносто',emoji: '9️⃣0️⃣', phrase: 'I have ninety fish.', tr: 'У меня девяносто рыб.' }
    ]
  }
};
const RU_WORDS = [
  'МАМА', 'ПАПА', 'КОТ', 'ДОМ', 'ЛЕС', 'СЫР', 'РАК', 'ЛУК', 
  'МЯЧ', 'СТОЛ', 'СТУЛ', 'ОКНО', 'РЫБА', 'РУКА', 'НОГА', 'ЗИМА', 'ВЕСНА'
];
let currentTheme = 'animals';
let mode = 0;

let savedProgress = {};
try { savedProgress = JSON.parse(localStorage.getItem('domashka_progress')) || {}; } catch (e) {}

const learnedByTheme = {};
const wrongByTheme = {};
Object.keys(THEMES).forEach(k => {
  if (savedProgress[k]) {
    learnedByTheme[k] = new Set(savedProgress[k].learned || []);
    wrongByTheme[k] = savedProgress[k].wrong || 0;
  } else {
    learnedByTheme[k] = new Set();
    wrongByTheme[k] = 0;
  }
});

function saveProgress() {
  const toSave = {};
  Object.keys(THEMES).forEach(k => {
    toSave[k] = { learned: [...learnedByTheme[k]], wrong: wrongByTheme[k] };
  });
  try { localStorage.setItem('domashka_progress', JSON.stringify(toSave)); } catch (e) {}
}

const panel = document.getElementById('panel');
const words = () => THEMES[currentTheme].words;
const learned = () => learnedByTheme[currentTheme];

function checkThemeComplete() {
  if (learned().size === words().length) {
    confetti();
    setTimeout(() => confetti(), 500);
    setTimeout(() => confetti(), 1000);
    // Можно добавить звук фанфар, если нужно
  }
}

function updProgress() {
  const total = words().length;
  const done = learned().size;
  document.getElementById('pcount').textContent = done;
  document.getElementById('ptotal').textContent = total;
  document.getElementById('perrors').textContent = wrongByTheme[currentTheme] || 0;
  document.getElementById('barFill').style.width = (total ? done / total * 100 : 0) + '%';
  saveProgress(); 
}

function addWrong() {
  wrongByTheme[currentTheme] = (wrongByTheme[currentTheme] || 0) + 1;
  updProgress();
}

function ding() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [523, 659, 784].forEach((f, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = f; o.connect(g); g.connect(ctx.destination);
      g.gain.setValueAtTime(0.12, ctx.currentTime + i * 0.09);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.09 + 0.25);
      o.start(ctx.currentTime + i * 0.09); o.stop(ctx.currentTime + i * 0.09 + 0.3);
    });
  } catch (e) {}
}

function confetti() {
  const em = ['🎉', '✨', '⭐', '🐾', '🌟'];
  for (let i = 0; i < 16; i++) {
    const c = document.createElement('div');
    c.className = 'confetti';
    c.textContent = em[Math.floor(Math.random() * em.length)];
    c.style.left = (Math.random() * 95) + 'vw';
    c.style.top = '-30px';
    c.style.animationDelay = (Math.random() * 0.5) + 's';
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 2400);
  }
}

function spellOut(str) {
  return str.split(' ').map(w => w.split('').join('-')).join('   ');
}

const PREFERRED_VOICES = [
  'Google US English', 'Google UK English Female', 'Microsoft Aria Online (Natural) - English (United States)',
  'Microsoft Jenny Online (Natural) - English (United States)', 'Microsoft Zira - English (United States)',
  'Microsoft David - English (United States)', 'Samantha', 'Karen', 'Daniel', 'Alex'
];

function getEnglishVoices() {
  if (!('speechSynthesis' in window)) return [];
  return window.speechSynthesis.getVoices().filter(v => /^en(-|_)/i.test(v.lang));
}

function pickBestVoice(enVoices) {
  for (const name of PREFERRED_VOICES) {
    const v = enVoices.find(v => v.name === name);
    if (v) return v;
  }
  const us = enVoices.find(v => /^en[-_]US/i.test(v.lang));
  if (us) return us;
  const gb = enVoices.find(v => /^en[-_]GB/i.test(v.lang));
  if (gb) return gb;
  return enVoices[0] || null;
}

function fillVoiceSelect() {
  const sel = document.getElementById('voiceSelect');
  const warn = document.getElementById('voiceWarn');
  if (!sel) return;
  if (!('speechSynthesis' in window)) {
    sel.innerHTML = '<option>Не поддерживается</option>';
    warn.style.display = 'block';
    warn.innerHTML = '<b>Браузер не поддерживает синтез речи.</b><br>Попробуй Chrome, Safari или Edge.';
    return;
  }
  const allVoices = window.speechSynthesis.getVoices();
  const en = getEnglishVoices();
  if (allVoices.length === 0) { sel.innerHTML = '<option>Загрузка голосов…</option>'; return; }
  if (en.length === 0) {
    sel.innerHTML = '<option>Нет английских голосов</option>';
    warn.style.display = 'block';
    warn.innerHTML = '<b>⚠️ На устройстве нет английского голоса.</b> Слова читаются по-русски.<br><b>iPhone:</b> Настройки → Основные → Язык и регион → English (US).<br><b>Android:</b> Настройки → Система → Языки → Синтез речи → Google → English.<br><b>Windows:</b> Параметры → Время и язык → Речь → Добавить голоса → English (US).';
    return;
  }
  warn.style.display = 'none';
  const savedVoiceName = localStorage.getItem('tts_voice_name');
  const savedVoice = savedVoiceName ? en.find(v => v.name === savedVoiceName) : null;
  const target = savedVoice || pickBestVoice(en);
  sel.innerHTML = '';
  en.forEach(v => {
    const opt = document.createElement('option');
    opt.value = v.name;
    opt.textContent = v.name + '  ·  ' + v.lang;
    if (target && v.name === target.name) opt.selected = true;
    sel.appendChild(opt);
  });
}

function getSelectedVoice() {
  const sel = document.getElementById('voiceSelect');
  if (!sel) return null;
  return window.speechSynthesis.getVoices().find(v => v.name === sel.value) || null;
}

function speak(text, el) {
  if (!('speechSynthesis' in window)) return;
  try {
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) window.speechSynthesis.cancel();
    
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.85; u.pitch = 1;
    
    // Проверяем: если есть русские буквы, ставим русский язык
    const isRussian = /[а-яА-Я]/.test(text);
    const voices = window.speechSynthesis.getVoices();
    
    if (isRussian) {
      u.lang = 'ru-RU';
      const ruVoice = voices.find(v => v.lang.startsWith('ru'));
      if (ruVoice) u.voice = ruVoice;
    } else {
      const voice = getSelectedVoice() || pickBestVoice(getEnglishVoices());
      if (voice) { u.voice = voice; u.lang = voice.lang; } else { u.lang = 'en-US'; }
    }
    
    if (el) {
      el.classList.add('speaking');
      const stop = () => el.classList.remove('speaking');
      u.onend = stop; u.onerror = stop; setTimeout(stop, 4000);
    }
    window.speechSynthesis.speak(u);
  } catch (e) { console.warn('Ошибка озвучки:', e); }
}

function testVoice() {
  const sel = document.getElementById('voiceSelect');
  if (sel && sel.value) localStorage.setItem('tts_voice_name', sel.value);
  speak('cat, dog, bird', null);
}

function initVoices() {
  fillVoiceSelect();
  if ('speechSynthesis' in window) window.speechSynthesis.onvoiceschanged = fillVoiceSelect;
  let tries = 0;
  const t = setInterval(() => {
    const ready = window.speechSynthesis && window.speechSynthesis.getVoices().length > 0;
    if (ready || tries++ > 10) { clearInterval(t); fillVoiceSelect(); }
  }, 300);
}

function showScreen(name) {
  document.getElementById('startScreen').style.display = name === 'start'   ? 'block' : 'none';
  document.getElementById('appScreen').style.display   = name === 'english' ? 'block' : 'none';
  document.getElementById('mathScreen').style.display  = name === 'math'    ? 'block' : 'none';
  document.getElementById('readingScreen').style.display = name === 'reading' ? 'block' : 'none';
  
  if (name === 'reading') {
    startReadingGame();
  }
}

function renderThemeTabs() {
  const box = document.getElementById('themeTabs');
  box.innerHTML = '';
  Object.entries(THEMES).forEach(([key, t]) => {
    const b = document.createElement('button');
    b.className = 'tab' + (key === currentTheme ? ' active' : '');
    b.textContent = t.title;
    b.addEventListener('click', () => {
      if (currentTheme === key) return;
      currentTheme = key;
      renderThemeTabs();
      updProgress();
      render();
    });
    box.appendChild(b);
  });
}

function render() {
  if (mode === 0) renderCards();
  if (mode === 1) renderBuild(0);
  if (mode === 2) renderWrite(0);
  if (mode === 3) renderMatch();
  if (mode === 4) renderAudio();
}

function showExample(phraseBox, phrase, tr) {
  if (!phraseBox) return;
  phraseBox.style.display = 'block';
  phraseBox.querySelector('.example-text').textContent = phrase;
  phraseBox.querySelector('.example-tr').textContent = tr || '';
  phraseBox.querySelector('.example-btn').onclick = (e) => speak(phrase, e.currentTarget);
}

function exampleBlockHtml() {
  return '<div class="example-card" id="phraseBox"><div class="example-title">📝 Пример</div><div class="example-text"></div><div class="example-tr"></div><button class="example-btn">🔊 Прослушать фразу</button></div>';
}

function renderCards() {
  const list = words();
  panel.innerHTML = '<div class="hint-line">🔊 Нажми на <b>картинку</b> — услышишь слово. Нажми на <b>карточку</b> — увидишь перевод.</div>';

  list.forEach(w => {
    const card = document.createElement('div');
    card.className = 'card-item';
    const phraseHtml = w.phrase ? '<div class="card-phrase"><div class="phrase-text">' + w.phrase + '</div><button class="phrase-btn">🔊</button></div>' : '';
    card.innerHTML = '<div class="emoji-img">' + w.emoji + '</div><div class="speak-badge">🔊</div><div class="word">' + w.en + '</div><div class="details" style="display:none"><div class="translate">' + w.ru + (w.tr ? ' — ' + w.tr : '') + '</div>' + phraseHtml + '</div><div class="tap">нажми на карточку, чтобы увидеть перевод 👆</div>';
    
    card.querySelector('.emoji-img').addEventListener('click', (e) => { e.stopPropagation(); speak(w.en, e.target); });
    const phraseBtn = card.querySelector('.phrase-btn');
    if (phraseBtn) phraseBtn.addEventListener('click', (e) => { e.stopPropagation(); speak(w.phrase, e.target); });
    card.addEventListener('click', () => {
      const d = card.querySelector('.details');
      const willShow = d.style.display === 'none';
      d.style.display = willShow ? 'block' : 'none';
      if (willShow) ding();
    });
    panel.appendChild(card);
  });
}

function renderBuild(idx) {
  const list = words();
  const w = list[idx];
  const target = w.en;
  panel.innerHTML = '<div class="hint-line">Собери слово по буквам: «' + w.ru + '»</div><div class="big-emoji">' + w.emoji + '</div>' + (w.tr ? '<div class="translate">' + w.tr + '</div>' : '') + '<div class="slots" id="slots"></div><div class="letters" id="letters"></div><div class="msg" id="msg"></div>' + exampleBlockHtml() + '<div><button class="btn blue" id="back">← Назад</button><button class="btn orange" id="next">Дальше →</button></div>';

  const slotsBox = panel.querySelector('#slots'), lbox = panel.querySelector('#letters'), msg = panel.querySelector('#msg'), phraseBox = panel.querySelector('#phraseBox');
  const slots = [];
  for (let i = 0; i < target.length; i++) {
    const s = document.createElement('div'); s.className = 'slot';
    if (target[i] === ' ') { s.classList.add('space'); s.textContent = ' '; }
    slotsBox.appendChild(s); slots.push(s);
  }
  let pos = 0;
  const advance = () => { while (pos < target.length && target[pos] === ' ') pos++; };
  advance();
  const pool = target.split('').filter(c => c !== ' ').sort(() => Math.random() - 0.5);

  pool.forEach(ch => {
    const c = document.createElement('button'); c.className = 'chip'; c.textContent = ch;
    c.addEventListener('click', () => {
      if (pos >= target.length) return;
      if (ch === target[pos]) {
        c.classList.add('used'); slots[pos].textContent = ch; pos++; advance();
        if (pos >= target.length) {
          msg.className = 'msg good'; msg.textContent = '🎉 Правильно! ' + w.en + ' — ' + w.ru;
          if (w.phrase) showExample(phraseBox, w.phrase, w.tr);
          ding(); confetti(); speak(w.en, null); learned().add(w.en); updProgress(); checkThemeComplete();
        }
      } else {
        c.classList.add('wrong'); msg.className = 'msg bad'; msg.textContent = 'Ой, не та буква! Попробуй ещё.';
        addWrong(); setTimeout(() => c.classList.remove('wrong'), 350);
      }
    });
    lbox.appendChild(c);
  });
  panel.querySelector('#back').onclick = () => renderBuild((idx + list.length - 1) % list.length);
  panel.querySelector('#next').onclick = () => renderBuild((idx + 1) % list.length);
}

function renderWrite(idx) {
  const list = words(); const w = list[idx];
  panel.innerHTML = '<div class="hint-line">Посмотри на картинку, вспомни слово и напиши его по-английски!</div><div class="big-emoji">' + w.emoji + '</div>' + (w.tr ? '<div class="translate">' + w.tr + '</div>' : '') + '<div class="translate">Подсказка по-русски: «' + w.ru + '»</div><input class="type" id="inp" autocomplete="off" spellcheck="false"><div class="msg" id="msg"></div>' + exampleBlockHtml() + '<div><button class="btn" id="check">Проверить ✔</button><button class="btn blue" id="peek">👀 Подсмотреть</button><button class="btn orange" id="next">Дальше →</button></div>';

  const inp = panel.querySelector('#inp'), msg = panel.querySelector('#msg'), phraseBox = panel.querySelector('#phraseBox');
  inp.focus(); inp.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });

  function check() {
    const val = inp.value.trim().toLowerCase().replace(/\s+/g, ' ');
    if (val === w.en) {
      inp.classList.add('ok'); msg.className = 'msg good'; msg.textContent = '🎉 Отлично написано! ' + w.en + ' — ' + w.ru;
      if (w.phrase) showExample(phraseBox, w.phrase, w.tr);
      ding(); confetti(); speak(w.en, null); learned().add(w.en); updProgress(); checkThemeComplete();
    } else {
      inp.classList.add('wrong'); msg.className = 'msg bad'; msg.textContent = 'Почти! «' + w.ru + '» пишется так: ' + spellOut(w.en);
      addWrong(); setTimeout(() => inp.classList.remove('wrong'), 400);
    }
  }
  panel.querySelector('#check').onclick = check;
  panel.querySelector('#peek').onclick = () => {
    msg.className = 'msg'; msg.textContent = 'Смотри внимательно: ' + spellOut(w.en) + ' — теперь напиши по памяти!';
    inp.value = ''; inp.focus();
  };
  panel.querySelector('#next').onclick = () => renderWrite((idx + 1) % list.length);
}

function renderMatch() {
  const list = words();
  panel.innerHTML = '<div class="hint-line">Соедини английское слово (слева) с переводом (справа): нажми сначала слово, потом перевод!</div><div class="match-grid" id="mg"></div><div class="msg" id="msg"></div>';
  const mg = panel.querySelector('#mg'), msg = panel.querySelector('#msg');
  let selEng = null, selRus = null, done = 0;

  const enColumn = list.map((w, i) => ({ txt: w.en, id: i, lang: 'en' })).sort(() => Math.random() - 0.5);
  const ruColumn = list.map((w, i) => ({ txt: w.ru, id: i, lang: 'ru' })).sort(() => Math.random() - 0.5);

  function makeCard(data) {
    const c = document.createElement('button'); c.className = 'mcard'; c.textContent = data.txt; c.dataset.id = data.id; c.dataset.lang = data.lang;
    c.addEventListener('click', () => {
      if (c.classList.contains('done')) return;
      if (data.lang === 'en') { mg.querySelectorAll('.mcard[data-lang="en"]').forEach(x => x.classList.remove('sel')); c.classList.add('sel'); selEng = c; speak(data.txt, null); }
      else { mg.querySelectorAll('.mcard[data-lang="ru"]').forEach(x => x.classList.remove('sel')); c.classList.add('sel'); selRus = c; }
      
      if (selEng && selRus) {
        if (selEng.dataset.id === selRus.dataset.id) {
          selEng.classList.add('done'); selRus.classList.add('done'); selEng.classList.remove('sel'); selRus.classList.remove('sel');
          selEng = selRus = null; done++; ding(); learned().add(list[data.id].en); updProgress(); checkThemeComplete();
          if (done === list.length) { msg.className = 'msg good'; msg.textContent = '🏆 Все пары найдены! Ты супер!'; confetti(); }
        } else {
          msg.className = 'msg bad'; msg.textContent = 'Не эта пара, попробуй ещё!'; addWrong();
          setTimeout(() => { if (selEng) selEng.classList.remove('sel'); if (selRus) selRus.classList.remove('sel'); selEng = selRus = null; }, 500);
        }
      }
    });
    return c;
  }
  for (let i = 0; i < list.length; i++) { mg.appendChild(makeCard(enColumn[i])); mg.appendChild(makeCard(ruColumn[i])); }
}

// ===================== РЕЖИМ 4: ЧИТАЕМ (АУДИРОВАНИЕ) =====================
function renderAudio() {
  const list = words();
  // Берем случайное слово
  const targetWord = list[Math.floor(Math.random() * list.length)];
  
  // Формируем 3 варианта (1 правильный и 2 случайных из этой же темы)
  let options = [targetWord];
  while (options.length < 3) {
    const fake = list[Math.floor(Math.random() * list.length)];
    if (!options.find(o => o.en === fake.en)) options.push(fake);
  }
  options.sort(() => Math.random() - 0.5); // Перемешиваем

  panel.innerHTML = 
    '<div class="hint-line">Прочитай слово и найди кнопку, где оно произносится!</div>' +
    '<div class="audio-word">' + targetWord.en + '</div>' +
    '<div class="audio-options" id="audioOpts"></div>';

  const container = panel.querySelector('#audioOpts');
  let answered = false;

  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'audio-btn';
    btn.innerHTML = '🔊'; // Только иконка
    btn.onclick = () => {
      if (answered) return;
      speak(opt.en, btn); // Озвучиваем слово
      
      // Даем время прослушать перед проверкой (если это не правильный ответ, 
      // то мы просто озвучиваем, но если правильный - засчитываем)
      if (opt.en === targetWord.en) {
        answered = true;
        btn.classList.add('correct');
        ding();
        learned().add(targetWord.en); 
        updProgress();
        checkThemeComplete();
        
        setTimeout(() => {
          // Через 1.5 секунды показываем новое слово
          if (mode === 4) renderAudio();
        }, 1500);
      }
    };
    container.appendChild(btn);
  });
}

// ===================== МАТЕМАТИКА =====================
let mathSelectedLevel = 2;
let mathOperation = 'mul';
let mathGameMode = 'train';
let mathRoundMultipliers = [];
let mathRoundIndex = 0;
let mathRoundCorrect = 0;
let mathCurrentAnswer = 0;
let mathIsAnswering = false;
const MATH_ROUND_SIZE = 10;

(function initMathLevels() {
  const grid = document.getElementById('mathLevelGrid');
  for (let i = 2; i <= 9; i++) {
    const btn = document.createElement('button');
    btn.className = 'math-level-btn' + (i === 2 ? ' selected' : '');
    btn.textContent = i;
    btn.addEventListener('click', () => selectMathLevel(i, btn));
    grid.appendChild(btn);
  }
})();

function selectMathLevel(level, btnElement) {
  mathSelectedLevel = level;
  document.querySelectorAll('.math-level-btn').forEach(b => b.classList.remove('selected'));
  btnElement.classList.add('selected');
}

function showMathScreen(name) {
  document.getElementById('mathAllTableScreen').style.display = name === 'alltable' ? 'block' : 'none';
  document.getElementById('mathStartScreen').style.display    = name === 'levels'   ? 'block' : 'none';
  document.getElementById('mathGameScreen').style.display     = name === 'game'     ? 'block' : 'none';
  document.getElementById('mathResultScreen').style.display   = name === 'result'   ? 'block' : 'none';
  document.getElementById('mathMatchScreen').style.display    = name === 'match'    ? 'block' : 'none';
}

function buildAllTable() {
  const box = document.getElementById('mathAllTableGrid');
  box.innerHTML = '';
  for (let level = 2; level <= 9; level++) {
    const col = document.createElement('div');
    col.className = 'math-all-col';
    let html = '<div class="math-all-col-title">на ' + level + '</div>';
    for (let i = 1; i <= 10; i++) {
      if (mathOperation === 'mul') html += '<div class="math-all-row">' + level + ' × ' + i + ' = <b>' + (level * i) + '</b></div>';
      else html += '<div class="math-all-row">' + (level * i) + ' ÷ ' + level + ' = <b>' + i + '</b></div>';
    }
    col.innerHTML = html; box.appendChild(col);
  }
}

function startMathGame() {
  mathRoundCorrect = 0; mathRoundIndex = 0; mathRoundMultipliers = [];
  for (let i = 1; i <= MATH_ROUND_SIZE; i++) mathRoundMultipliers.push(i);
  mathRoundMultipliers.sort(() => Math.random() - 0.5);
  document.getElementById('mathScoreText').textContent = '0';
  showMathScreen('game'); generateMathTask();
}

function generateMathTask() {
  mathIsAnswering = false;
  document.getElementById('mathPraise').classList.remove('show');
  document.getElementById('mathProgressText').textContent = mathRoundIndex + 1;

  const mult = mathRoundMultipliers[mathRoundIndex];
  const isMissing = Math.random() < 0.3; 
  const isFindFirst = Math.random() < 0.5; 

  let questionText = '';

  if (mathOperation === 'mul') {
    if (!isMissing) {
      mathCurrentAnswer = mathSelectedLevel * mult;
      questionText = mathSelectedLevel + ' × ' + mult + ' = ?';
    } else {
      if (isFindFirst) {
        mathCurrentAnswer = mathSelectedLevel;
        questionText = '? × ' + mult + ' = ' + (mathSelectedLevel * mult);
      } else {
        mathCurrentAnswer = mult;
        questionText = mathSelectedLevel + ' × ? = ' + (mathSelectedLevel * mult);
      }
    }
  } else {
    if (!isMissing) {
      mathCurrentAnswer = mult;
      questionText = (mathSelectedLevel * mult) + ' ÷ ' + mathSelectedLevel + ' = ?';
    } else {
      mathCurrentAnswer = mathSelectedLevel;
      questionText = (mathSelectedLevel * mult) + ' ÷ ? = ' + mult;
    }
  }
  
  document.getElementById('mathTaskDisplay').textContent = questionText;

  const options = [mathCurrentAnswer];
  while (options.length < 4) {
    let fake;
    if (Math.random() > 0.5) fake = mathCurrentAnswer + Math.floor(Math.random() * 6) - 3;
    else fake = Math.floor(Math.random() * 10) + 1;
    if (fake > 0 && fake !== mathCurrentAnswer && !options.includes(fake)) options.push(fake);
  }
  options.sort(() => Math.random() - 0.5);

  const container = document.getElementById('mathOptionsContainer');
  container.innerHTML = '';
  options.forEach(opt => {
    const btn = document.createElement('button'); btn.className = 'math-option-btn'; btn.textContent = opt;
    btn.addEventListener('click', () => checkMathAnswer(opt, btn)); container.appendChild(btn);
  });
}

function showMathPraise(count) {
  let msg = '';
  if (count === 5) msg = '👍 Молодец!';
  else if (count === 7) msg = '🌟 Умница!';
  else if (count === 10) msg = '🏆 Просто молодчина!';
  if (!msg) return;
  const el = document.getElementById('mathPraise'); el.textContent = msg; el.classList.add('show');
  if (count === 10) confetti();
}

function checkMathAnswer(userAnswer, btnElement) {
  if (mathIsAnswering) return; mathIsAnswering = true;
  if (userAnswer === mathCurrentAnswer) {
    btnElement.classList.add('correct'); mathRoundCorrect++;
    document.getElementById('mathScoreText').textContent = mathRoundCorrect;
    ding(); showMathPraise(mathRoundCorrect);
    setTimeout(nextMathQuestion, [5, 7, 10].includes(mathRoundCorrect) ? 1500 : 1000);
  } else {
    btnElement.classList.add('wrong');
    document.querySelectorAll('.math-option-btn').forEach(b => { if (parseInt(b.textContent) === mathCurrentAnswer) b.classList.add('correct'); });
    setTimeout(nextMathQuestion, 1600);
  }
}

function nextMathQuestion() {
  mathRoundIndex++;
  if (mathRoundIndex >= MATH_ROUND_SIZE) { showMathResult(); return; }
  generateMathTask();
}

function showMathResult() {
  const c = mathRoundCorrect;
  let emoji, title, sub;
  if (c === 10) { emoji = '🏆'; title = 'Просто молодчина!'; sub = 'Все 10 примеров решены верно!'; }
  else if (c >= 7) { emoji = '🌟'; title = 'Умница!'; sub = 'Правильно ' + c + ' из 10. Очень хорошо!'; }
  else if (c >= 5) { emoji = '👍'; title = 'Молодец!'; sub = 'Правильно ' + c + ' из 10. Продолжай тренироваться!'; }
  else { emoji = '💪'; title = 'Хорошая попытка!'; sub = 'Правильно ' + c + ' из 10. Попробуй ещё раз!'; }
  document.getElementById('mathResultEmoji').textContent = emoji;
  document.getElementById('mathResultTitle').textContent = title;
  document.getElementById('mathResultScore').textContent = sub;
  showMathScreen('result'); if (c >= 7) confetti();
}

// ===================== МАТЕМАТИКА: НАЙДИ ПАРУ =====================
function startMathMatch() {
  const mg = document.getElementById('mathMatchGrid');
  const msg = document.getElementById('mathMatchMsg');
  mg.innerHTML = ''; msg.textContent = '';
  let selLeft = null, selRight = null, done = 0;

  const pairs = [];
  const usedAnswers = new Set();
  
  while (pairs.length < 5) {
    const lvl = Math.floor(Math.random() * 8) + 2; 
    const mult = Math.floor(Math.random() * 10) + 1; 
    
    let expr, ans;
    if (mathOperation === 'mul') {
      expr = lvl + ' × ' + mult;
      ans = lvl * mult;
    } else {
      expr = (lvl * mult) + ' ÷ ' + lvl;
      ans = mult;
    }

    if (!usedAnswers.has(ans)) {
      usedAnswers.add(ans);
      pairs.push({ expr, ans, id: pairs.length });
    }
  }

  const leftCol = pairs.map(p => ({ txt: p.expr, id: p.id, lang: 'en' })).sort(() => Math.random() - 0.5);
  const rightCol = pairs.map(p => ({ txt: p.ans.toString(), id: p.id, lang: 'ru' })).sort(() => Math.random() - 0.5);

  function makeCard(data) {
    const c = document.createElement('button');
    c.className = 'mcard'; c.textContent = data.txt;
    c.dataset.id = data.id; c.dataset.lang = data.lang;
    
    c.addEventListener('click', () => {
      if (c.classList.contains('done')) return;
      
      if (data.lang === 'en') {
        mg.querySelectorAll('.mcard[data-lang="en"]').forEach(x => x.classList.remove('sel'));
        c.classList.add('sel'); selLeft = c;
      } else {
        mg.querySelectorAll('.mcard[data-lang="ru"]').forEach(x => x.classList.remove('sel'));
        c.classList.add('sel'); selRight = c;
      }

      if (selLeft && selRight) {
        if (selLeft.dataset.id === selRight.dataset.id) {
          selLeft.classList.add('done'); selRight.classList.add('done');
          selLeft.classList.remove('sel'); selRight.classList.remove('sel');
          selLeft = selRight = null;
          done++; ding();
          if (done === 5) { msg.className = 'msg good'; msg.textContent = '🏆 Все пары найдены! Ты супер!'; confetti(); }
        } else {
          msg.className = 'msg bad'; msg.textContent = 'Не эта пара, попробуй ещё!';
          setTimeout(() => {
            if (selLeft) selLeft.classList.remove('sel');
            if (selRight) selRight.classList.remove('sel');
            selLeft = selRight = null;
          }, 500);
        }
      }
    });
    return c;
  }

  for (let i = 0; i < 5; i++) {
    mg.appendChild(makeCard(leftCol[i]));
    mg.appendChild(makeCard(rightCol[i]));
  }
}
let currentReadingTarget = '';

function startReadingGame() {
  const optsContainer = document.getElementById('readingOptions');
  const msg = document.getElementById('readingMsg');
  const playBtn = document.getElementById('playRussianWord');
  optsContainer.innerHTML = '';
  msg.textContent = '';

  // Выбираем 1 правильное слово и 2 неправильных
  const shuffled = [...RU_WORDS].sort(() => Math.random() - 0.5);
  const options = shuffled.slice(0, 3);
  currentReadingTarget = options[0]; // Первое слово будет правильным
  
  // Озвучиваем его сразу при старте
  setTimeout(() => speak(currentReadingTarget, playBtn), 300);

  // Кнопка повтора
  playBtn.onclick = () => speak(currentReadingTarget, playBtn);

  // Перемешиваем варианты для показа
  options.sort(() => Math.random() - 0.5);

  let answered = false;

  options.forEach(word => {
    const btn = document.createElement('button');
    btn.className = 'reading-btn';
    btn.textContent = word;
    
    btn.onclick = () => {
      if (answered) return;
      
      if (word === currentReadingTarget) {
        answered = true;
        btn.classList.add('correct');
        msg.className = 'msg good';
        msg.textContent = '🎉 Правильно! Молодец!';
        ding();
        confetti();
        
        // Через 1.5 сек даем новое слово
        setTimeout(() => {
          startReadingGame();
        }, 1500);
      } else {
        btn.classList.add('wrong');
        msg.className = 'msg bad';
        msg.textContent = 'Ой, не это слово. Послушай еще раз!';
        setTimeout(() => btn.classList.remove('wrong'), 500);
      }
    };
    optsContainer.appendChild(btn);
  });
}

// ... (В обработчиках кнопок стартового экрана добавляем переход на чтение)
document.querySelectorAll('.subject-btn').forEach(b => {
  b.addEventListener('click', () => {
    if (b.dataset.subject === 'english') {
      showScreen('english');
      updProgress();
      render();
    } else if (b.dataset.subject === 'math') {
      showScreen('math');
      buildAllTable();
      showMathScreen('alltable');
    } else if (b.dataset.subject === 'reading') {
      showScreen('reading');
    }
  });
});

// Добавляем кнопку "На главную" для чтения
document.getElementById('readingBackHome').addEventListener('click', () => showScreen('start'));
// ===================== ЗАПУСК И ОБРАБОТЧИКИ =====================
document.getElementById('testVoice').addEventListener('click', testVoice);
document.getElementById('voiceSelect').addEventListener('change', () => { localStorage.setItem('tts_voice_name', document.getElementById('voiceSelect').value); speak('bird', null); });
document.querySelectorAll('.subject-btn').forEach(b => {
  b.addEventListener('click', () => {
    if (b.dataset.subject === 'english') {
      showScreen('english');
      updProgress();
      render();
    } else if (b.dataset.subject === 'math') {
      showScreen('math');
      buildAllTable();
      showMathScreen('alltable');
    } else if (b.dataset.subject === 'reading') {
      showScreen('reading');
    }
  });
});

document.getElementById('resetProgress').addEventListener('click', (e) => { 
  e.preventDefault(); 
  learnedByTheme[currentTheme].clear(); 
  wrongByTheme[currentTheme] = 0; 
  updProgress(); 
  render(); 
});

document.querySelectorAll('#modeTabs .tab').forEach(t => t.addEventListener('click', () => { document.querySelectorAll('#modeTabs .tab').forEach(x => x.classList.remove('active')); t.classList.add('active'); mode = +t.dataset.m; render(); }));

// Кнопки навигации математики
document.getElementById('mathAllStartBtn').addEventListener('click', () => showMathScreen('levels'));
document.getElementById('mathLevelsBackToTable').addEventListener('click', () => showMathScreen('alltable'));
document.getElementById('mathGameAbort').addEventListener('click', () => showMathScreen('levels'));
document.getElementById('mathRestartBtn').addEventListener('click', startMathGame);
document.getElementById('mathResultBackBtn').addEventListener('click', () => showMathScreen('levels'));
document.getElementById('mathMatchBackBtn').addEventListener('click', () => showMathScreen('levels'));

// Умножение / Деление
document.querySelectorAll('.math-toggle-btn[data-op]').forEach(btn => {
  btn.addEventListener('click', () => {
    mathOperation = btn.dataset.op;
    document.querySelectorAll('.math-toggle-btn[data-op]').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.math-toggle-btn[data-op="' + mathOperation + '"]').forEach(b => b.classList.add('active'));
    buildAllTable();
  });
});

// Тренировка / Найди пару
document.querySelectorAll('.math-toggle-btn[data-mode]').forEach(btn => {
  btn.addEventListener('click', () => {
    mathGameMode = btn.dataset.mode;
    document.querySelectorAll('.math-toggle-btn[data-mode]').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.math-toggle-btn[data-mode="' + mathGameMode + '"]').forEach(b => b.classList.add('active'));
    document.getElementById('mathStartBtn').textContent = mathGameMode === 'train' ? 'Начать тренировку' : 'Начать игру';
  });
});

// Кнопка "Начать"
document.getElementById('mathStartBtn').addEventListener('click', () => {
  if (mathGameMode === 'train') {
    startMathGame();
  } else {
    startMathMatch();
    showMathScreen('match');
  }
});
document.getElementById('readingBackHome').addEventListener('click', () => showScreen('start'));
initVoices(); renderThemeTabs(); updProgress(); render(); showScreen('start'); buildAllTable(); showMathScreen('alltable');
