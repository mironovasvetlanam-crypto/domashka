// ===================== ДАННЫЕ =====================
const THEMES = { /* Твой блок THEMES оставь как был */ };

const RU_WORDS = [
  'МАМА', 'ПАПА', 'КОТ', 'ДОМ', 'ЛЕС', 'СЫР', 'РАК', 'ЛУК', 'МЯЧ', 'СТОЛ', 
  'СТУЛ', 'ОКНО', 'РЫБА', 'РУКА', 'НОГА', 'ЗИМА', 'ВЕСНА', 'ЛЕТО', 'ОСЕНЬ',
  'СОК', 'НОС', 'РОТ', 'САД', 'ДУБ', 'ЕЛЬ', 'МОРЕ', 'ПОЛЕ', 'ГОРА', 'РЕКА',
  'КОЗА', 'ОВЦА', 'ЛИСА', 'ВОЛК', 'ЗАЯЦ', 'ЁЖИК', 'ПТИЦА', 'ГНЕЗДО', 'ЛИСТ'
];

const MODES = [ /* Оставь как было */ ];

// ===================== СОСТОЯНИЕ =====================
let currentGrade = null;
let currentTheme = 'animals';
let mode = 'cards';

let savedProgress = {};
try { savedProgress = JSON.parse(localStorage.getItem('domashka_progress')) || {}; } catch (e) {}

const learnedByTheme = {}, wrongByTheme = {};
Object.keys(THEMES).forEach(k => {
  if (savedProgress[k]) {
    const validWords = THEMES[k].words.map(w => w.en);
    const savedWords = (savedProgress[k].learned || []).filter(w => validWords.includes(w));
    learnedByTheme[k] = new Set(savedWords);
    wrongByTheme[k] = savedProgress[k].wrong || 0;
  } else { learnedByTheme[k] = new Set(); wrongByTheme[k] = 0; }
});

// ... (функции saveProgress, updProgress, addWrong, ding, confetti, speak, initVoices, навигация остаются)

// ===================== МАТЕМАТИКА 4 КЛАСС: ЗАДАЧИ =====================
const WORD_PROBLEMS = [
  // Уровень 1: Простое умножение (с анимацией)
  { text: "В одной коробке 6 карандашей. Сколько карандашей в 4 таких коробках?", a: 6, b: 4, ans: 24, anim: '✏️', animCount: 4, animLabel: 'коробки' },
  { text: "За один день мама печёт 5 пирожков. Сколько пирожков она испечёт за 3 дня?", a: 5, b: 3, ans: 15, anim: '🥧', animCount: 3, animLabel: 'дня' },
  { text: "В классе 4 ряда парт, по 6 парт в каждом ряду. Сколько всего парт в классе?", a: 4, b: 6, ans: 24, anim: '🪑', animCount: 4, animLabel: 'ряда' },
  // Уровень 2: Чуть сложнее
  { text: "Купили 3 ручки по 5 рублей и 2 тетради по 10 рублей. Сколько всего денег потратили?", ans: 35, options: [35, 25, 40, 30] },
  { text: "В саду росло 4 яблони. С каждой собрали по 8 кг яблок. Из 10 кг сварили варенье. Сколько кг яблок осталось?", ans: 22, options: [22, 32, 18, 12] }
];

let wpScore = 0, wpLevel = 1, currentWpIndex = 0;

function showMath4() {
  showScreen('mathScreen');
  document.getElementById('math1Menu').style.display = 'none';
  document.getElementById('math4Block').style.display = 'none';
  document.getElementById('wordProblemsScreen').style.display = 'none';
  document.getElementById('lengthScreen').style.display = 'none';
  document.getElementById('math4Menu').style.display = 'block';
}

function showMathTables() {
  document.getElementById('math4Menu').style.display = 'none';
  document.getElementById('math4Block').style.display = 'block';
  buildAllTable(); showMathScreen('alltable');
}

// --- ЗАДАЧИ ---
function showWordProblems() {
  document.getElementById('math4Menu').style.display = 'none';
  document.getElementById('wordProblemsScreen').style.display = 'block';
  wpScore = 0; currentWpIndex = 0;
  loadWordProblem();
}

function loadWordProblem() {
  const container = document.getElementById('wpOptions');
  container.innerHTML = '';
  document.getElementById('wpMsg').textContent = '';
  
  // Выбираем задачу
  const prob = WORD_PROBLEMS[currentWpIndex];
  
  if (currentWpIndex === 0) {
    document.getElementById('wpLevelTitle').textContent = "Уровень 1 (с анимацией)";
    document.getElementById('wpText').textContent = prob.text;
    const animBox = document.getElementById('wpAnimation');
    animBox.innerHTML = '';
    
    // Анимация: 4 коробки с карандашами
    for (let i = 0; i < prob.animCount; i++) {
      const row = document.createElement('div');
      row.style.display = 'flex'; row.style.gap = '2px'; row.style.marginRight = '10px'; row.style.marginBottom = '10px';
      for (let j = 0; j < prob.a; j++) {
        const item = document.createElement('div');
        item.className = 'anim-item';
        item.textContent = prob.anim;
        item.style.animationDelay = (i * 0.3 + j * 0.05) + 's';
        row.appendChild(item);
      }
      animBox.appendChild(row);
    }
    
    let opts = [prob.ans];
    while (opts.length < 4) { let f = Math.floor(Math.random() * 20) + 10; if (!opts.includes(f)) opts.push(f); }
    opts.sort(() => Math.random() - 0.5);
    
    opts.forEach(o => {
      const b = document.createElement('button'); b.className = 'math-option-btn'; b.textContent = o;
      b.onclick = () => checkWpAns(o, prob.ans, b);
      container.appendChild(b);
    });
  } else {
    document.getElementById('wpLevelTitle').textContent = "Уровень 2";
    document.getElementById('wpAnimation').innerHTML = ''; // Без анимации
    document.getElementById('wpText').textContent = prob.text;
    
    prob.options.sort(() => Math.random() - 0.5);
    prob.options.forEach(o => {
      const b = document.createElement('button'); b.className = 'math-option-btn'; b.textContent = o;
      b.onclick = () => checkWpAns(o, prob.ans, b);
      container.appendChild(b);
    });
  }
}

function checkWpAns(u, correct, btn) {
  if (btn.disabled) return;
  const msg = document.getElementById('wpMsg');
  if (u === correct) {
    btn.classList.add('correct'); msg.className = 'msg good'; msg.textContent = '🎉 Верно!';
    ding(); confetti();
    setTimeout(() => {
      currentWpIndex++;
      if (currentWpIndex >= 3) {
        // Конец уровня 1 (первые 3 задачи)
        document.getElementById('wordProblemsScreen').innerHTML = `
          <div class="big-emoji">🌟</div>
          <div class="math-result-title">Уровень 1 пройден!</div>
          <button class="math-start-btn" onclick="currentWpIndex=3; loadWordProblem()">Перейти к Уровню 2</button>
          <button class="math-back-btn" onclick="showMath4()">← Назад</button>
        `;
      } else if (currentWpIndex >= WORD_PROBLEMS.length) {
         document.getElementById('wordProblemsScreen').innerHTML = `
          <div class="big-emoji">🏆</div>
          <div class="math-result-title">Все задачи решены!</div>
          <button class="math-start-btn" onclick="showMath4()">В меню</button>
        `;
      } else {
        loadWordProblem();
      }
    }, 1500);
  } else {
    btn.classList.add('wrong'); btn.disabled = true; msg.className = 'msg bad'; msg.textContent = 'Ой, не правильно. Попробуй ещё.';
  }
}

// --- МЕРЫ ДЛИНЫ ---
const LENGTH_QS = [
  { q: "1 м = ? см", ans: 100, opts: [10, 100, 1000, 50] },
  { q: "1 дм = ? см", ans: 10, opts: [10, 100, 5, 20] },
  { q: "1 м = ? дм", ans: 10, opts: [10, 100, 50, 5] },
  { q: "3 м = ? см", ans: 300, opts: [30, 300, 3000, 100] },
  { q: "50 дм = ? м", ans: 5, opts: [5, 50, 500, 10] }
];
let lenIdx = 0;

function startLength() {
  document.getElementById('math4Menu').style.display = 'none';
  document.getElementById('lengthScreen').style.display = 'block';
  lenIdx = 0;
  loadLengthQ();
}

function loadLengthQ() {
  if (lenIdx >= LENGTH_QS.length) {
    document.getElementById('lengthScreen').innerHTML = `
      <div class="big-emoji">📏</div>
      <div class="math-result-title">Отлично! Ты знаешь меры длины!</div>
      <button class="math-start-btn" onclick="showMath4()">В меню</button>
    `;
    return;
  }
  const q = LENGTH_QS[lenIdx];
  document.getElementById('lengthTask').textContent = q.q;
  document.getElementById('lengthMsg').textContent = '';
  const container = document.getElementById('lengthOptions'); container.innerHTML = '';
  
  const opts = [...q.opts].sort(() => Math.random() - 0.5);
  opts.forEach(o => {
    const b = document.createElement('button'); b.className = 'math-option-btn'; b.textContent = o;
    b.onclick = () => {
      if (o === q.ans) {
        b.classList.add('correct'); ding(); confetti();
        document.getElementById('lengthMsg').className = 'msg good'; document.getElementById('lengthMsg').textContent = '🎉 Верно!';
        setTimeout(() => { lenIdx++; loadLengthQ(); }, 1500);
      } else {
        b.classList.add('wrong'); document.getElementById('lengthMsg').className = 'msg bad'; document.getElementById('lengthMsg').textContent = 'Попробуй ещё.';
      }
    };
    container.appendChild(b);
  });
}

// ===================== ЧТЕНИЕ 1 КЛАСС =====================
function showReadingMenu() {
  document.getElementById('readingMenu').style.display = 'block';
  document.getElementById('readingAudioScreen').style.display = 'none';
  document.getElementById('readingWriteScreen').style.display = 'none';
}

function startReadingGame() {
  document.getElementById('readingMenu').style.display = 'none';
  document.getElementById('readingAudioScreen').style.display = 'block';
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

let currentWriteWord = '';
function startWritingGame() {
  document.getElementById('readingMenu').style.display = 'none';
  document.getElementById('readingWriteScreen').style.display = 'block';
  document.getElementById('readingWriteMsg').textContent = '';
  document.getElementById('readingWriteInput').value = '';
  currentWriteWord = RU_WORDS[Math.floor(Math.random() * RU_WORDS.length)];
  
  const playBtn = document.getElementById('playRussianWriteWord');
  setTimeout(() => speak(currentWriteWord, playBtn), 300);
  playBtn.onclick = () => speak(currentWriteWord, playBtn);
  document.getElementById('readingWriteInput').focus();
}

function checkReadingWrite() {
  const inp = document.getElementById('readingWriteInput');
  const msg = document.getElementById('readingWriteMsg');
  if (inp.value.trim().toUpperCase() === currentWriteWord) {
    msg.className = 'msg good'; msg.textContent = '🎉 Молодец! Правильно!';
    ding(); confetti();
    setTimeout(startWritingGame, 1500); // Новое слово
  } else {
    msg.className = 'msg bad'; msg.textContent = 'Почти! Послушай еще раз и попробуй снова.';
    inp.style.borderColor = '#e53935';
    setTimeout(() => inp.style.borderColor = '', 500);
  }
}

// ===================== ПРОПИСИ =====================
function showPropisiScreen() {
  showScreen('propisiScreen');
  const grid = document.getElementById('propisiGrid'); grid.innerHTML = '';
  const caps = 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ'.split('');
  const lower = 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя'.split('');
  const digits = ['0','1','2','3','4','5','6','7','8','9'];
  
  // Буквы парами (Заглавная + строчная)
  for (let i = 0; i < caps.length; i++) {
    const el = document.createElement('div'); 
    el.className = 'propisi-item';
    el.innerHTML = `<span class="propisi-caps">${caps[i]}</span><span class="propisi-lower">${lower[i]}</span>`;
    grid.appendChild(el);
  }
  
  // Цифры в конце
  digits.forEach(d => {
    const el = document.createElement('div'); 
    el.className = 'propisi-item propisi-caps'; 
    el.textContent = d; 
    grid.appendChild(el); 
  });
}

// ===================== МАТЕМАТИКА 4 КЛАСС (Деление) =====================
// Найди в функции buildAllTable() и genMathTask() замену ' ÷ ' на ' : '

// Функция buildAllTable (обновленная):
function buildAllTable() {
  const box = document.getElementById('mathAllTableGrid'); box.innerHTML = '';
  for (let l = 2; l <= 9; l++) {
    let html = '<div class="math-all-col"><div class="math-all-col-title">на ' + l + '</div>';
    for (let i = 1; i <= 10; i++) { 
      if (mathOp === 'mul') html += '<div class="math-all-row">' + l + ' × ' + i + ' = <b>' + (l * i) + '</b></div>'; 
      else html += '<div class="math-all-row">' + (l * i) + ' : ' + l + ' = <b>' + i + '</b></div>'; 
    }
    box.innerHTML += html + '</div>';
  }
}

// Функция genMathTask (обновленная):
function genMathTask() {
  mathIsAns = false; document.getElementById('mathPraise').classList.remove('show');
  document.getElementById('mathProgressText').textContent = mathQIdx + 1;
  const m = Math.floor(Math.random() * 10) + 1; const isMiss = Math.random() < 0.3; let q = '';
  if (mathOp === 'mul') {
    if (!isMiss) { mathAns = mathLvl * m; q = mathLvl + ' × ' + m + ' = ?'; }
    else if (Math.random() < 0.5) { mathAns = mathLvl; q = '? × ' + m + ' = ' + (mathLvl * m); }
    else { mathAns = m; q = mathLvl + ' × ? = ' + (mathLvl * m); }
  } else {
    if (!isMiss) { mathAns = m; q = (mathLvl * m) + ' : ' + mathLvl + ' = ?'; }
    else { mathAns = mathLvl; q = (mathLvl * m) + ' : ? = ' + m; }
  }
  document.getElementById('mathTaskDisplay').textContent = q;
  let opts = [mathAns]; while (opts.length < 4) { let f = Math.floor(Math.random() * 10) + 1; if (!opts.includes(f)) opts.push(f); }
  opts.sort(() => Math.random() - 0.5);
  const c = document.getElementById('mathOptionsContainer'); c.innerHTML = '';
  opts.forEach(o => { const b = document.createElement('button'); b.className = 'math-option-btn'; b.textContent = o; b.onclick = () => checkMathAns(o, b); c.appendChild(b); });
}

// ... (Остальные функции оставь как были) ...
