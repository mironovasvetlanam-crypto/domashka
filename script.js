// ===================== ДАННЫЕ =====================
const THEMES = { /* Твой блок THEMES оставь как был (или скопируй из прошлого раза) */ };
// ВСТАВЬ СЮДА СВОЙ БЛОК THEMES (он не менялся)

// ОГРОМНЫЙ СЛОВАРЬ ДЛЯ ЧТЕНИЯ (слоги и простые слова)
const RU_WORDS = [
  'МАМА', 'ПАПА', 'КОТ', 'ДОМ', 'ЛЕС', 'СЫР', 'РАК', 'ЛУК', 'МЯЧ', 'СТОЛ', 
  'СТУЛ', 'ОКНО', 'РЫБА', 'РУКА', 'НОГА', 'ЗИМА', 'ВЕСНА', 'ЛЕТО', 'ОСЕНЬ',
  'СОК', 'НОС', 'РОТ', 'САД', 'ДУБ', 'ЕЛЬ', 'МОРЕ', 'ПОЛЕ', 'ГОРА', 'РЕКА',
  'КОЗА', 'ОВЦА', 'ЛИСА', 'ВОЛК', 'МЕДВЕДЬ', 'ЗАЯЦ', 'ЁЖИК', 'ПТИЦА', 'ГНЕЗДО',
  'МА', 'МО', 'МУ', 'МЫ', 'МИ', 'ПА', 'ПО', 'ПУ', 'ПЫ', 'ПИ',
  'БА', 'БО', 'БУ', 'БЫ', 'БИ', 'ДА', 'ДО', 'ДУ', 'ДЫ', 'ДИ',
  'КА', 'КО', 'КУ', 'КЫ', 'КИ', 'ЛА', 'ЛО', 'ЛУ', 'ЛЫ', 'ЛИ',
  'НА', 'НО', 'НУ', 'НЫ', 'НИ', 'РА', 'РО', 'РУ', 'РЫ', 'РИ',
  'СА', 'СО', 'СУ', 'СЫ', 'СИ', 'ТА', 'ТО', 'ТУ', 'ТЫ', 'ТИ'
];

const MODES = [ /* Оставь как было: Карточки, Собери слово и т.д. */ ];
// СКОПИРУЙ БЛОК MODES СЮДА

// ===================== СОСТОЯНИЕ =====================
let currentGrade = null;
let currentTheme = 'animals';
let mode = 'cards';
let savedProgress = {};
try { savedProgress = JSON.parse(localStorage.getItem('domashka_progress')) || {}; } catch (e) {}
const learnedByTheme = {}, wrongByTheme = {};
Object.keys(THEMES).forEach(k => {
  if (savedProgress[k]) { learnedByTheme[k] = new Set(savedProgress[k].learned || []); wrongByTheme[k] = savedProgress[k].wrong || 0; }
  else { learnedByTheme[k] = new Set(); wrongByTheme[k] = 0; }
});

// ... (Функции saveProgress, updProgress, addWrong, ding, confetti, speak, initVoices, навигация goHome, showScreen, showSubjectScreen, showMath1, backToMath1Menu, showMath4, showRussianReading, showPropisiScreen оставь как в прошлом коде) ...

// Я напишу только те функции, которые изменились или новые:

// --- МАТЕМАТИКА 1 КЛАСС (СОСТАВ ЧИСЛА) ---
let sostavScore = 0;
let sostavQIdx = 0;
let sostavTargetNum = 5;

function startSostav() {
  document.getElementById('math1Menu').style.display = 'none';
  document.getElementById('sostavScreen').style.display = 'block';
  sostavScore = 0;
  sostavQIdx = 0;
  document.getElementById('sostavScoreText').textContent = '0';
  nextSostavTask();
}

function nextSostavTask() {
  sostavQIdx++;
  document.getElementById('sostavProgress').textContent = sostavQIdx;
  document.getElementById('sostavMsg').textContent = '';
  document.getElementById('sostavPraise').classList.remove('show');
  
  // Выбираем случайное число от 5 до 9
  const nums = [5, 6, 7, 8, 9];
  sostavTargetNum = nums[Math.floor(Math.random() * nums.length)];
  document.getElementById('sostavTarget').textContent = sostavTargetNum;

  const correctPairs = [];
  for (let i = 0; i <= sostavTargetNum; i++) {
    if (i <= 9 && (sostavTargetNum - i) <= 9) {
      correctPairs.push([i, sostavTargetNum - i]);
    }
  }

  // Выбираем 4 правильных ответа
  const selectedCorrect = correctPairs.sort(() => Math.random() - 0.5).slice(0, 4);
  
  // Генерируем 3 неправильных (ловушки)
  const wrongPairs = [];
  while (wrongPairs.length < 3) {
    const a = Math.floor(Math.random() * 8) + 1;
    const b = Math.floor(Math.random() * 8) + 1;
    if (a + b !== sostavTargetNum) wrongPairs.push([a, b]);
  }

  // Смешиваем всё
  const allOptions = [...selectedCorrect, ...wrongPairs].sort(() => Math.random() - 0.5);

  const container = document.getElementById('sostavOptions');
  container.innerHTML = '';
  allOptions.forEach(([a, b]) => {
    const label = document.createElement('label');
    label.className = 'sostav-item';
    label.innerHTML = `<input type="checkbox" value="${a}+${b}"> ${a} + ${b}`;
    // Визуальная подсветка при клике
    const cb = label.querySelector('input');
    cb.onchange = () => { label.classList.toggle('selected', cb.checked); };
    container.appendChild(label);
  });

  document.getElementById('sostavCheckBtn').onclick = () => {
    const checkboxes = container.querySelectorAll('input[type="checkbox"]');
    let allCorrect = true;
    checkboxes.forEach(cb => {
      const [a, b] = cb.value.split('+').map(Number);
      const isCorrectPair = (a + b === sostavTargetNum);
      if (cb.checked !== isCorrectPair) allCorrect = false;
    });

    const msg = document.getElementById('sostavMsg');
    if (allCorrect) {
      msg.className = 'msg good'; msg.textContent = '🎉 Верно!';
      ding(); sostavScore++;
      document.getElementById('sostavScoreText').textContent = sostavScore;
      
      if ([5, 7, 10].includes(sostavScore)) {
        const praise = document.getElementById('sostavPraise');
        praise.textContent = sostavScore === 10 ? '🏆 Просто молодчина!' : (sostavScore === 7 ? '🌟 Умница!' : '👍 Молодец!');
        praise.classList.add('show');
        if (sostavScore === 10) confetti();
      }
      
      setTimeout(nextSostavTask, 1500);
    } else {
      msg.className = 'msg bad'; msg.textContent = 'Есть ошибки! Проверь ещё раз.';
    }
  };
}

// --- ПРОПИСИ ---
function renderPropisi(typeIndex) {
  const grid = document.getElementById('propisiGrid');
  grid.innerHTML = '';
  const caps = 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ'.split('');
  const lower = 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя'.split('');
  const digits = ['0','1','2','3','4','5','6','7','8','9'];

  if (typeIndex === 0) { // Цифры
    digits.forEach(d => { const el = document.createElement('div'); el.className = 'propisi-item'; el.textContent = d; grid.appendChild(el); });
  } else if (typeIndex === 1) { // Заглавные
    caps.forEach(c => { const el = document.createElement('div'); el.className = 'propisi-item propisi-cursive'; el.textContent = c; grid.appendChild(el); });
  } else if (typeIndex === 2) { // Строчные
    lower.forEach(c => { const el = document.createElement('div'); el.className = 'propisi-item propisi-cursive'; el.textContent = c; grid.appendChild(el); });
  } else if (typeIndex === 3) { // Парами
    for (let i = 0; i < caps.length; i++) {
      const el = document.createElement('div'); el.className = 'propisi-item propisi-cursive';
      el.textContent = caps[i] + ' ' + lower[i];
      grid.appendChild(el);
    }
  }
}

// Остальные функции (Математика 4 класс, Английский, Чтение) оставь как в предыдущем скрипте.
// Убедись, что в конце файла вызывается initVoices(); showScreen('gradeScreen');
