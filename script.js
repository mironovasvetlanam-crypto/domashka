// ===================== АЛФАВИТ =====================
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

function renderAlphabet(mode) {
  document.getElementById('alphTab1').classList.toggle('active', mode === 'listen');
  document.getElementById('alphTab2').classList.toggle('active', mode === 'find');
  const box = document.getElementById('alphabetContent');
  box.innerHTML = '';

  if (mode === 'listen') {
    box.innerHTML = '<div class="hint-line">Нажми на букву — услышишь её название</div>';
    const grid = document.createElement('div'); grid.className = 'alphabet-grid';
    ALPHABET.forEach(ch => {
      const b = document.createElement('button'); b.className = 'alpha-btn';
      b.innerHTML = '<span class="alpha-big">' + ch + '</span><span class="alpha-small">' + ch.toLowerCase() + '</span>';
      b.onclick = () => speak(ch);
      grid.appendChild(b);
    });
    box.appendChild(grid);
  } else {
    const target = ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
    const btnPlay = document.createElement('button');
    btnPlay.className = 'big-speaker-btn'; btnPlay.textContent = '🔊';
    btnPlay.onclick = () => speak(target);
    box.appendChild(btnPlay);
    const hint = document.createElement('div'); hint.className = 'hint-line';
    hint.textContent = 'Нажми ту букву, которую услышал';
    box.appendChild(hint);

    let opts = [target];
    while (opts.length < 4) {
      const f = ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
      if (!opts.includes(f)) opts.push(f);
    }
    opts.sort(() => Math.random() - 0.5);
    const grid = document.createElement('div'); grid.className = 'alphabet-grid';
    opts.forEach(ch => {
      const b = document.createElement('button'); b.className = 'alpha-btn';
      b.innerHTML = '<span class="alpha-big">' + ch + '</span><span class="alpha-small">' + ch.toLowerCase() + '</span>';
      b.onclick = () => {
        if (ch === target) { b.classList.add('correct'); ding(); confetti(); setTimeout(() => renderAlphabet('find'), 1200); }
        else { b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 500); }
      };
      grid.appendChild(b);
    });
    box.appendChild(grid);
    setTimeout(() => speak(target), 400);
  }
}

// ===================== УЧИМСЯ ЧИТАТЬ ===================== 
const READING_RULES = [
  { title: 'A', columns: [
      { title: 'Открытый слог', sound: '[eɪ]', words: [
        ['cake','торт'],['snake','змея'],['lake','озеро'],['plane','самолёт'],['Jane','Джейн'],
        ['name','имя'],['plate','тарелка'],['Dave','Дейв'],['game','игра'],['make','делать']
      ]},
      { title: 'Закрытый слог', sound: '[æ]', words: [
        ['cat','кошка'],['fat','толстый'],['hat','шляпа'],['bat','летучая мышь'],['cap','кепка'],
        ['black','чёрный'],['can','уметь'],['hand','рука'],['man','мужчина'],['Dan','Дэн'],
        ['and','и'],['have','иметь'],['ant','муравей'],['has','имеет'],['Pam','Пэм']
      ]}
  ]},
  { title: 'I', columns: [
      { title: 'Открытый слог', sound: '[aɪ]', words: [
        ['bike','велосипед'],['like','нравиться'],['Mike','Майк'],['kite','воздушный змей'],['write','писать'],
        ['white','белый'],['fine','хороший'],['nine','девять'],['ride','кататься'],['drive','водить'],
        ['five','пять'],['ice','лёд'],['I','я'],['hi','привет'],['time','время']
      ]},
      { title: 'Закрытый слог', sound: '[ɪ]', words: [
        ['milk','молоко'],['pink','розовый'],['Kim','Ким'],['sit','сидеть'],['big','большой'],
        ['swim','плавать'],['rich','богатый'],['is','есть'],['sister','сестра'],['kitten','котёнок'],
        ['little','маленький'],['listen','слушать'],['his','его'],['film','фильм'],['hill','холм']
      ]}
  ]},
  { title: 'E', columns: [
      { title: 'Открытый слог', sound: '[iː]', words: [
        ['we','мы'],['me','мне'],['be','быть'],['he','он'],['she','она'],
        ['Pete','Пит'],['these','эти'],['theme','тема'],['scene','сцена'],['eve','канун']
      ]},
      { title: 'Закрытый слог', sound: '[e]', words: [
        ['zebra','зебра'],['seven','семь'],['desk','парта'],['men','мужчины'],['ten','десять'],
        ['pen','ручка'],['hen','курица'],['red','красный'],['bed','кровать'],['wet','мокрый'],
        ['egg','яйцо'],['leg','нога'],['dress','платье'],['elf','эльф'],['Ken','Кен']
      ]}
  ]},
  { title: 'Y', columns: [
      { title: 'Открытый слог', sound: '[aɪ]', words: [
        ['my','мой'],['fly','летать'],['sky','небо'],['why','почему'],['try','пробовать']
      ]},
      { title: 'Закрытый слог', sound: '[ɪ]', words: [
        ['happy','счастливый'],['funny','смешной'],['puppy','щенок'],['silly','глупый'],['candy','конфета']
      ]}
  ]},
  { title: 'O', columns: [
      { title: 'Открытый слог', sound: '[əʊ]', words: [
        ['no','нет'],['go','идти'],['home','дом'],['nose','нос'],['rose','роза']
      ]},
      { title: 'Закрытый слог', sound: '[ɒ]', words: [
        ['dog','собака'],['box','коробка'],['hot','горячий'],['fox','лиса'],['top','верх']
      ]}
  ]},
  { title: 'U', columns: [
      { title: 'Открытый слог', sound: '[juː]', words: [
        ['use','использовать'],['cute','милый'],['music','музыка'],['pupil','ученик'],['tulip','тюльпан']
      ]},
      { title: 'Закрытый слог', sound: '[ʌ]', words: [
        ['cup','чашка'],['bus','автобус'],['sun','солнце'],['run','бежать'],['nut','орех']
      ]}
  ]},
  { title: 'EE, EA', columns: [
      { title: 'ee', sound: '[iː]', words: [
        ['bee','пчела'],['tree','дерево'],['feet','ступни'],['deep','глубокий'],['feel','чувствовать'],
        ['sweets','конфеты'],['green','зелёный'],['queen','королева']
      ]},
      { title: 'ea', sound: '[iː]', words: [
        ['eat','есть'],['meat','мясо'],['team','команда'],['read','читать'],['jeans','джинсы'],
        ['peas','горох'],['please','пожалуйста']
      ]}
  ]},
  { title: 'NG, CK', columns: [
      { title: 'ng', sound: '[ŋ]', words: [
        ['sing','петь'],['ring','звонить'],['long','длинный'],['king','король'],['song','песня'],
        ['strong','сильный'],['jungle','джунгли']
      ]},
      { title: 'ck', sound: '[k]', words: [
        ['clock','часы'],['duck','утка'],['socks','носки'],['chicken','цыплёнок'],['pack','паковать'],
        ['quick','быстрый'],['kick','пинать'],['black','чёрный']
      ]}
  ]},
  { title: 'AY, EY, OY', columns: [
      { title: 'ay', sound: '[eɪ]', words: [
        ['day','день'],['play','играть'],['way','путь'],['say','говорить'],['today','сегодня'],['Friday','пятница']
      ]},
      { title: 'ey', sound: '[eɪ]', words: [
        ['grey','серый'],['they','они'],['hey','эй'],['obey','слушаться'],['valley','долина']
      ]},
      { title: 'oy', sound: '[ɔɪ]', words: [
        ['boy','мальчик'],['toy','игрушка'],['joy','радость'],['enjoy','наслаждаться'],['royal','королевский']
      ]}
  ]},
  { title: 'ERE, EAR, ARE', columns: [
      { title: 'ere', sound: '[eə]', words: [
        ['where','где'],['there','там'],['here','здесь'],['sphere','сфера'],['mere','просто']
      ]},
      { title: 'ear', sound: '[eə]', words: [
        ['pear','груша'],['bear','медведь'],['wear','носить'],['hare','заяц'],['near','рядом'],['dear','дорогой']
      ]},
      { title: 'are', sound: '[eə]', words: [
        ['square','квадрат'],['share','делиться'],['care','забота'],['prepare','готовить'],['rare','редкий']
      ]}
  ]},
  { title: 'TH, WH', columns: [
      { title: 'th', sound: '[θ], [ð]', words: [
        ['mother','мама'],['brother','брат'],['three','три'],['think','думать'],['thanks','спасибо'],
        ['this','это'],['that','тот'],['the','артикль'],['they','они'],['then','тогда'],['teeth','зубы']
      ]},
      { title: 'wh', sound: '[w], [h]', words: [
        ['whale','кит'],['white','белый'],['when','когда'],['why','почему'],['what','что'],['who','кто']
      ]}
  ]},
  { title: 'SH, PH, CH', columns: [
      { title: 'sh', sound: '[ʃ]', words: [
        ['ship','корабль'],['fish','рыба'],['shell','ракушка'],['shop','магазин'],['shine','сиять'],['she','она'],['wish','желание']
      ]},
      { title: 'ph', sound: '[f]', words: [
        ['phone','телефон'],['dolphin','дельфин'],['elephant','слон'],['photo','фото'],['graph','график']
      ]},
      { title: 'ch', sound: '[tʃ]', words: [
        ['cheese','сыр'],['chips','чипсы'],['cherry','вишня'],['teacher','учитель'],['chocolate','шоколад'],['beach','пляж'],['chimp','шимпанзе']
      ]}
  ]}
];
 
let rrSetIndex = 0;
let rrCurrentRule = -1;

function renderReadingRule(index) {
  if (rrCurrentRule !== index) {
    rrSetIndex = 0;
    rrCurrentRule = index;
  }
  const rule = READING_RULES[index];
  const box = document.getElementById('readingRulesPanel');
  box.innerHTML = '';

  const row = document.createElement('div'); row.className = 'rr-row';

  const makeWordBtn = ([word, tr]) => {
    const b = document.createElement('button');
    b.className = 'rr-word';
    b.innerHTML = `<span class="rr-word-text">${word}</span><span class="rr-word-tr">${tr}</span>`;
    b.onclick = () => speak(word);
    return b;
  };

  const showColumnWords = (column, container) => {
    const wordsArr = column.words || [];
    if (!wordsArr.length) return;

    const shuffled = [...wordsArr].sort(() => Math.random() - 0.5);
    const pageSize = 5;
    const pages = Math.max(1, Math.ceil(shuffled.length / pageSize));
    const page = rrSetIndex % pages;

    let slice = shuffled.slice(page * pageSize, page * pageSize + pageSize);
    if (slice.length < pageSize && shuffled.length >= pageSize) {
      slice = slice.concat(shuffled.slice(0, pageSize - slice.length));
    }

    slice.forEach(item => container.appendChild(makeWordBtn(item)));
  };

  const cols = document.createElement('div');
  cols.className = 'rr-cols cols-' + rule.columns.length;

  rule.columns.forEach(column => {
    const c = document.createElement('div');
    c.className = 'rr-col';
    c.innerHTML = `<div class="rr-col-title">${column.title}<small>${column.sound || ''}</small></div>`;
    showColumnWords(column, c);
    cols.appendChild(c);
  });

  row.appendChild(cols);

  const nextBtn = document.createElement('button');
  nextBtn.className = 'rr-next-btn';
  nextBtn.textContent = 'Дальше →';
  nextBtn.onclick = () => { rrSetIndex++; renderReadingRule(index); };
  row.appendChild(nextBtn);

  box.appendChild(row);
}
// ===================== ДАННЫЕ =====================
const THEMES = {
  animals: { title: 'Животные', words: [
    { en: 'cat', ru: 'кошка', emoji: '🐱', phrase: 'The cat is sleeping.', tr: 'Кошка спит.' },
    { en: 'dog', ru: 'собака', emoji: '🐶', phrase: 'The dog is running.', tr: 'Собака бежит.' },
    { en: 'bird', ru: 'птица', emoji: '🐦', phrase: 'The bird is singing.', tr: 'Птица поёт.' },
    { en: 'fish', ru: 'рыба', emoji: '🐟', phrase: 'The fish is swimming.', tr: 'Рыба плывёт.' },
    { en: 'rabbit', ru: 'кролик', emoji: '🐰', phrase: 'The rabbit is jumping.', tr: 'Кролик прыгает.' },
    { en: 'horse', ru: 'лошадь', emoji: '🐴', phrase: 'The horse is fast.', tr: 'Лошадь быстрая.' }
  ]},
  animals2: { title: 'Животные 2', words: [
    { en: 'elephant', ru: 'слон', emoji: '🐘', phrase: 'The elephant is big.', tr: 'Слон большой.' },
    { en: 'monkey', ru: 'обезьяна', emoji: '🐒', phrase: 'The monkey is funny.', tr: 'Обезьяна смешная.' },
    { en: 'spider', ru: 'паук', emoji: '🕷️', phrase: 'The spider is small.', tr: 'Паук маленький.' },
    { en: 'snail', ru: 'улитка', emoji: '🐌', phrase: 'The snail is slow.', tr: 'Улитка медленная.' },
    { en: 'frog', ru: 'жаба', emoji: '🐸', phrase: 'The frog is green.', tr: 'Жаба зеленая.' },
    { en: 'fox', ru: 'лиса', emoji: '🦊', phrase: 'The fox is red.', tr: 'Лиса рыжая.' }
  ]},
  food: { title: 'Еда', words: [
    { en: 'apple', ru: 'яблоко', emoji: '🍎', phrase: 'I eat an apple.', tr: 'Я ем яблоко.' },
    { en: 'banana', ru: 'банан', emoji: '🍌', phrase: 'I like bananas.', tr: 'Я люблю бананы.' },
    { en: 'orange', ru: 'апельсин', emoji: '🍊', phrase: 'The orange is sweet.', tr: 'Апельсин сладкий.' },
    { en: 'bread', ru: 'хлеб', emoji: '🍞', phrase: 'The bread is fresh.', tr: 'Хлеб свежий.' },
    { en: 'milk', ru: 'молоко', emoji: '🥛', phrase: 'I drink milk.', tr: 'Я пью молоко.' },
    { en: 'water', ru: 'вода', emoji: '💧', phrase: 'I drink water.', tr: 'Я пью воду.' }
  ]},
  sweets: { title: 'Сладкое', words: [
    { en: 'sweets', ru: 'конфеты', emoji: '🍬', phrase: 'I like sweets.', tr: 'Я люблю конфеты.' },
    { en: 'chocolate', ru: 'шоколад', emoji: '🍫', phrase: 'The chocolate is tasty.', tr: 'Шоколад вкусный.' },
    { en: 'ice cream', ru: 'мороженое', emoji: '🍦', phrase: 'I eat ice cream.', tr: 'Я ем мороженое.' },
    { en: 'cake', ru: 'торт', emoji: '🎂', phrase: 'The cake is big.', tr: 'Торт большой.' },
    { en: 'juice', ru: 'сок', emoji: '🧃', phrase: 'I like juice.', tr: 'Я люблю сок.' }
  ]},
  family: { title: 'Семья', words: [
    { en: 'mother', ru: 'мама', emoji: '👩', phrase: 'My mother is kind.', tr: 'Моя мама добрая.' },
    { en: 'father', ru: 'папа', emoji: '👨', phrase: 'My father is strong.', tr: 'Мой папа сильный.' },
    { en: 'sister', ru: 'сестра', emoji: '👧', phrase: 'My sister is small.', tr: 'Моя сестра маленькая.' },
    { en: 'brother', ru: 'брат', emoji: '👦', phrase: 'My brother is funny.', tr: 'Мой брат смешной.' },
    { en: 'grandmother', ru: 'бабушка', emoji: '👵', phrase: 'My grandmother is nice.', tr: 'Моя бабушка хорошая.' },
    { en: 'grandfather', ru: 'дедушка', emoji: '👴', phrase: 'My grandfather is wise.', tr: 'Мой дедушка мудрый.' }
  ]},
  home: { title: 'Дом', words: [
    { en: 'house', ru: 'дом', emoji: '🏠', phrase: 'My house is big.', tr: 'Мой дом большой.' },
    { en: 'flat', ru: 'квартира', emoji: '🏢', phrase: 'I live in a flat.', tr: 'Я живу в квартире.' },
    { en: 'kitchen', ru: 'кухня', emoji: '🍳', phrase: 'The kitchen is clean.', tr: 'Кухня чистая.' },
    { en: 'bedroom', ru: 'спальня', emoji: '🛏️', phrase: 'The bedroom is small.', tr: 'Спальня маленькая.' },
    { en: 'bathroom', ru: 'ванная', emoji: '🛁', phrase: 'The bathroom is here.', tr: 'Ванная здесь.' },
    { en: 'living room', ru: 'гостиная', emoji: '🛋️', phrase: 'The living room is warm.', tr: 'Гостиная тёплая.' },
    { en: 'garden', ru: 'сад', emoji: '🌳', phrase: 'The garden is green.', tr: 'Сад зелёный.' }
  ]},
  birthday: { title: 'День рождения', words: [
    { en: 'birthday', ru: 'день рождения', emoji: '🎁', phrase: 'Happy birthday!', tr: 'С днём рождения!' },
    { en: 'present', ru: 'подарок', emoji: '🎀', phrase: 'The present is red.', tr: 'Подарок красный.' },
    { en: 'party', ru: 'вечеринка', emoji: '🎉', phrase: 'The party is fun.', tr: 'Вечеринка весёлая.' },
    { en: 'candle', ru: 'свечка', emoji: '🕯️', phrase: 'The candle is on the cake.', tr: 'Свечка на торте.' },
    { en: 'balloon', ru: 'шарик', emoji: '🎈', phrase: 'The balloon is blue.', tr: 'Шарик синий.' }
  ]},
  body: { title: 'Тело', words: [
    { en: 'head', ru: 'голова', emoji: '👤', phrase: 'My head hurts.', tr: 'У меня болит голова.' },
    { en: 'eyes', ru: 'глаза', emoji: '👀', phrase: 'I have blue eyes.', tr: 'У меня голубые глаза.' },
    { en: 'nose', ru: 'нос', emoji: '👃', phrase: 'My nose is small.', tr: 'Мой нос маленький.' },
    { en: 'mouth', ru: 'рот', emoji: '👄', phrase: 'Open your mouth.', tr: 'Открой рот.' },
    { en: 'ears', ru: 'уши', emoji: '👂', phrase: 'I have two ears.', tr: 'У меня два уха.' },
    { en: 'arms', ru: 'руки', emoji: '💪', phrase: 'My arms are strong.', tr: 'Мои руки сильные.' },
    { en: 'legs', ru: 'ноги', emoji: '🦵', phrase: 'My legs are long.', tr: 'Мои ноги длинные.' }
  ]},
  can_sing: { title: 'Я умею петь', words: [
    { en: 'sing', ru: 'петь', emoji: '🎤', phrase: 'I can sing.', tr: 'Я умею петь.' },
    { en: 'dance', ru: 'танцевать', emoji: '💃', phrase: 'I can dance.', tr: 'Я умею танцевать.' },
    { en: 'jump', ru: 'прыгать', emoji: '🦘', phrase: 'I can jump.', tr: 'Я умею прыгать.' },
    { en: 'swim', ru: 'плавать', emoji: '🏊', phrase: 'I can swim.', tr: 'Я умею плавать.' },
    { en: 'run', ru: 'бегать', emoji: '🏃', phrase: 'I can run.', tr: 'Я умею бегать.' },
    { en: 'fly', ru: 'летать', emoji: '🕊️', phrase: 'A bird can fly.', tr: 'Птица умеет летать.' }
  ]},
  weather: { title: 'Погода', words: [
    { en: 'sunny', ru: 'солнечно', emoji: '☀️', phrase: 'It is sunny.', tr: 'Солнечно.' },
    { en: 'raining', ru: 'идёт дождь', emoji: '🌧️', phrase: 'It is raining.', tr: 'Идёт дождь.' },
    { en: 'snowing', ru: 'идёт снег', emoji: '❄️', phrase: 'It is snowing.', tr: 'Идёт снег.' },
    { en: 'windy', ru: 'ветрено', emoji: '💨', phrase: 'It is windy.', tr: 'Ветрено.' },
    { en: 'hot', ru: 'жарко', emoji: '🔥', phrase: 'It is hot.', tr: 'Жарко.' },
    { en: 'cold', ru: 'холодно', emoji: '🥶', phrase: 'It is cold.', tr: 'Холодно.' }
  ]},
  seasons: { title: 'Времена года', words: [
    { en: 'spring', ru: 'весна', emoji: '🌱', phrase: 'Spring is green.', tr: 'Весна зелёная.' },
    { en: 'summer', ru: 'лето', emoji: '☀️', phrase: 'Summer is hot.', tr: 'Лето жаркое.' },
    { en: 'autumn', ru: 'осень', emoji: '🍂', phrase: 'Autumn is yellow.', tr: 'Осень жёлтая.' },
    { en: 'winter', ru: 'зима', emoji: '❄️', phrase: 'Winter is white.', tr: 'Зима белая.' }
  ]},
  clothes: { title: 'Одежда', words: [
    { en: 'boots', ru: 'ботинки', emoji: '👢', phrase: 'The boots are new.', tr: 'Ботинки новые.' },
    { en: 'jacket', ru: 'куртка', emoji: '🧥', phrase: 'The jacket is warm.', tr: 'Куртка тёплая.' },
    { en: 'jeans', ru: 'джинсы', emoji: '👖', phrase: 'The jeans are blue.', tr: 'Джинсы синие.' },
    { en: 'dress', ru: 'платье', emoji: '👗', phrase: 'The dress is nice.', tr: 'Платье красивое.' },
    { en: 'hat', ru: 'шапка', emoji: '🧢', phrase: 'The hat is red.', tr: 'Шапка красная.' },
    { en: 'T-shirt', ru: 'футболка', emoji: '👕', phrase: 'I like my T-shirt.', tr: 'Я люблю свою футболку.' },
    { en: 'shorts', ru: 'шорты', emoji: '🩳', phrase: 'The shorts are short.', tr: 'Шорты короткие.' },
    { en: 'socks', ru: 'носки', emoji: '🧦', phrase: 'The socks are white.', tr: 'Носки белые.' }
  ]},
  colors: { title: 'Цвета', words: [
    { en: 'red', ru: 'красный', emoji: '🔴', phrase: 'The apple is red.', tr: 'Яблоко красное.' },
    { en: 'blue', ru: 'синий', emoji: '🔵', phrase: 'The sky is blue.', tr: 'Небо синее.' },
    { en: 'green', ru: 'зеленый', emoji: '🟢', phrase: 'The grass is green.', tr: 'Трава зеленая.' },
    { en: 'yellow', ru: 'желтый', emoji: '🟡', phrase: 'The sun is yellow.', tr: 'Солнце желтое.' },
    { en: 'black', ru: 'черный', emoji: '⚫', phrase: 'The cat is black.', tr: 'Кошка черная.' },
    { en: 'white', ru: 'белый', emoji: '⚪', phrase: 'The snow is white.', tr: 'Снег белый.' },
    { en: 'orange', ru: 'оранжевый', emoji: '🟠', phrase: 'The orange is orange.', tr: 'Апельсин оранжевый.' },
    { en: 'pink', ru: 'розовый', emoji: '🌸', phrase: 'The flower is pink.', tr: 'Цветок розовый.' }
  ]},
  num1: { title: 'Числа 1-10', words: [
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
  ]},
  num2: { title: 'Числа 11-20', words: [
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
  ]},
  num3: { title: 'Десятки', words: [
    { en: 'ten',    ru: 'десять',      emoji: '🔟', phrase: 'Ten is a good number.', tr: 'Десять — хорошее число.' },
    { en: 'twenty', ru: 'двадцать',    emoji: '2️⃣0️⃣', phrase: 'I have twenty toys.', tr: 'У меня двадцать игрушек.' },
    { en: 'thirty', ru: 'тридцать',    emoji: '3️⃣0️⃣', phrase: 'I have thirty books.', tr: 'У меня тридцать книг.' },
    { en: 'forty',  ru: 'сорок',       emoji: '4️⃣0️⃣', phrase: 'I have forty pens.',  tr: 'У меня сорок ручек.' },
    { en: 'fifty',  ru: 'пятьдесят',   emoji: '5️⃣0️⃣', phrase: 'I have fifty hats.',  tr: 'У меня пятьдесят шляп.' },
    { en: 'sixty',  ru: 'шестьдесят',  emoji: '6️⃣0️⃣', phrase: 'I have sixty eggs.', tr: 'У меня шестьдесят яиц.' },
    { en: 'seventy',ru: 'семьдесят',   emoji: '7️⃣0️⃣', phrase: 'I have seventy cars.',tr: 'У меня семьдесят машин.' },
    { en: 'eighty', ru: 'восемьдесят', emoji: '8️⃣0️⃣', phrase: 'I have eighty balls.',tr: 'У меня восемьдесят мячей.' },
    { en: 'ninety', ru: 'девяносто',   emoji: '9️⃣0️⃣', phrase: 'I have ninety fish.', tr: 'У меня девяносто рыб.' }
  ]}
};

const RU_WORDS = [
  'МАМА', 'ПАПА', 'КОТ', 'ДОМ', 'ЛЕС', 'СЫР', 'РАК', 'ЛУК', 'МЯЧ', 'СТОЛ',
  'СТУЛ', 'ОКНО', 'РЫБА', 'РУКА', 'НОГА', 'ЗИМА', 'ВЕСНА', 'ЛЕТО', 'ОСЕНЬ',
  'СОК', 'НОС', 'РОТ', 'САД', 'ДУБ', 'ЕЛЬ', 'МОРЕ', 'ПОЛЕ', 'ГОРА', 'РЕКА',
  'КОЗА', 'ОВЦА', 'ЛИСА', 'ВОЛК', 'ЗАЯЦ', 'ЁЖИК', 'ПТИЦА', 'ГНЕЗДО', 'ЛИСТ'
];

const MODES = [
  { id: 'cards', title: 'Карточки' }, { id: 'build', title: 'Собери слово' },
  { id: 'write', title: 'Напиши по памяти' }, { id: 'match', title: 'Найди пару' },
  { id: 'audio', title: 'Читаем' }
];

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

function saveProgress() {
  const toSave = {};
  Object.keys(THEMES).forEach(k => { toSave[k] = { learned: [...learnedByTheme[k]], wrong: wrongByTheme[k] }; });
  try { localStorage.setItem('domashka_progress', JSON.stringify(toSave)); } catch (e) {}
}

const panel = document.getElementById('panel');
const words = () => THEMES[currentTheme].words;
const learned = () => learnedByTheme[currentTheme];

function checkThemeComplete() {
  if (learned().size === words().length) { confetti(); setTimeout(confetti, 500); return true; }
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
      g.gain.setValueAtTime(0.12, ctx.currentTime + i * 0.09);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.09 + 0.25);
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
      <button class="menu-btn" onclick="showMath1()">Математика</button>
      <button class="menu-btn" onclick="showRussianReading()">Чтение</button>
      <button class="menu-btn" onclick="showPropisiScreen()" style="grid-column: span 2;">Прописи</button>
    `;
 } else if (grade === 2 || grade === 3) {
  container.innerHTML = `
    <button class="menu-btn" onclick="showEnglishGroups()">Английский</button>
    <button class="menu-btn" onclick="showMathSoon()">Математика</button>
  `;
} else {
    container.innerHTML = `
      <button class="menu-btn" onclick="showEnglishGroups()">Английский</button>
      <button class="menu-btn" onclick="showMath4()">Математика</button>
    `;
  }
}
function showEnglishGroups() {
  showScreen('englishGroupsScreen');
  const box = document.getElementById('englishGroupsScreen');
  const btns = box.querySelectorAll('.menu-grid .menu-btn');
  if (!btns.length) return;

  if (currentGrade === 2 || currentGrade === 3) {
    btns[0].style.display = 'none'; // Слова
    btns[1].style.display = 'none'; // Грамматика
    btns[2].style.display = 'block';
    btns[3].style.display = 'block';
    btns[2].style.gridColumn = 'span 2';
    btns[3].style.gridColumn = 'span 2';
  } else {
    btns[0].style.display = 'block';
    btns[1].style.display = 'block';
    btns[2].style.display = 'block';
    btns[3].style.display = 'block';
    btns[2].style.gridColumn = '';
    btns[3].style.gridColumn = '';
  }
}

function showAlphabet() {
  showScreen('alphabetScreen');
  renderAlphabet('listen');
}

function showReadingRules() {
  showScreen('readingRulesMenuScreen');
  const box = document.getElementById('readingRulesMenu');
  box.innerHTML = '';
  READING_RULES.forEach((rule, i) => {
    const b = document.createElement('button');
    b.className = 'menu-btn';
    b.textContent = rule.title;
    b.onclick = () => openReadingRule(i);
    box.appendChild(b);
  });
}

function showReadingRulesMenu() {
  showReadingRules();
}

function openReadingRule(i) {
  rrSetIndex = 0; // сброс листания при входе в правило
  showScreen('readingRulesScreen');
  document.getElementById('readingRulesTitle').textContent = READING_RULES[i].title;
  renderReadingRule(i);
}

function showMath1() {
  showScreen('mathScreen');
  ['math1Menu','math4Menu','math4Block','sostavScreen','sostavAllScreen','sravniScreen','drill3Screen','drillChooseScreen','drillNumScreen','wordProblemsScreen','lengthScreen','lengthQuizScreen','weightScreen','weightQuizScreen','clockRussianScreen','mathSoonScreen'].forEach(id => {
    const el = document.getElementById(id); if (el) el.style.display = 'none';
  });
  document.getElementById('math1Menu').style.display = 'block';
}
function backToMath1Menu() { showMath1(); }
 
function showMathSoon() {
  showScreen('mathScreen');
  ['math1Menu','math4Menu','math4Block','sostavScreen','sostavAllScreen','sravniScreen','drill3Screen','wordProblemsScreen','lengthScreen','weightScreen','weightQuizScreen','clockRussianScreen'].forEach(id => {
    const el = document.getElementById(id); if (el) el.style.display = 'none';
  });
  document.getElementById('mathSoonScreen').style.display = 'block';
}
 
function showMath4() {
  showScreen('mathScreen');
  ['math1Menu','math4Menu','math4Block','sostavScreen','sostavAllScreen','sravniScreen','drill3Screen','wordProblemsScreen','lengthScreen','weightScreen','weightQuizScreen','clockRussianScreen','mathSoonScreen'].forEach(id => {
    const el = document.getElementById(id); if (el) el.style.display = 'none';
  });
  document.getElementById('math4Menu').style.display = 'block';
}

function showMathTables() {
  document.getElementById('math4Menu').style.display = 'none';
  document.getElementById('math4Block').style.display = 'block';
  buildAllTable(); showMathScreen('alltable');
}

function showRussianReading() { showScreen('readingScreen'); showReadingMenu(); }

function showPropisiScreen() {
  showScreen('propisiScreen');
  const grid = document.getElementById('propisiGrid'); grid.innerHTML = '';
  const vowels = 'АЕЁИОУЫЭЮЯаеёиоуыэюя';
  const caps = 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ'.split('');
  const lower = 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя'.split('');
  const digits = ['0','1','2','3','4','5','6','7','8','9'];

  for (let i = 0; i < caps.length; i++) {
    const el = document.createElement('div');
    const cls = vowels.includes(caps[i]) ? 'propisi-vowel' : 'propisi-consonant';
    el.className = 'propisi-item ' + cls;
    el.textContent = caps[i] + lower[i];
    grid.appendChild(el);
  }
  digits.forEach(d => {
    const el = document.createElement('div');
    el.className = 'propisi-item propisi-digits';
    el.textContent = d;
    grid.appendChild(el);
  });
}

// ===================== ВРЕМЯ (ENGLISH) =====================
const TIME_QUESTIONS = [
  { time: "5:15", h: 5, m: 15, correct: "It is quarter past five", options: ["It is quarter past five", "It is quarter to five", "It is half past five"] },
  { time: "6:50", h: 6, m: 50, correct: "It is ten to seven", options: ["It is ten past six", "It is ten to seven", "It is half past six"] },
  { time: "3:30", h: 3, m: 30, correct: "It is half past three", options: ["It is half past three", "It is half to three", "It is quarter past three"] },
  { time: "8:00", h: 8, m: 0, correct: "It is eight o'clock", options: ["It is eight o'clock", "It is eight hours", "It is half past eight"] },
  { time: "9:45", h: 9, m: 45, correct: "It is quarter to ten", options: ["It is quarter to ten", "It is quarter past nine", "It is fifteen to nine"] },
  { time: "2:20", h: 2, m: 20, correct: "It is twenty past two", options: ["It is twenty past two", "It is twenty to two", "It is half past two"] },
  { time: "1:00", h: 1, m: 0, correct: "It is one o'clock", options: ["It is one o'clock", "It is one hour", "It is half past one"] },
  { time: "4:15", h: 4, m: 15, correct: "It is quarter past four", options: ["It is quarter past four", "It is quarter to four", "It is fifteen to four"] },
  { time: "7:30", h: 7, m: 30, correct: "It is half past seven", options: ["It is half past seven", "It is half to seven", "It is thirty past seven"] },
  { time: "10:40", h: 10, m: 40, correct: "It is twenty to eleven", options: ["It is twenty to eleven", "It is twenty past ten", "It is forty past ten"] },
  { time: "11:55", h: 11, m: 55, correct: "It is five to twelve", options: ["It is five to twelve", "It is five past eleven", "It is eleven fifty-five to twelve"] },
  { time: "2:45", h: 2, m: 45, correct: "It is quarter to three", options: ["It is quarter to three", "It is quarter past two", "It is fifteen to two"] },
  { time: "6:10", h: 6, m: 10, correct: "It is ten past six", options: ["It is ten past six", "It is ten to six", "It is ten past seven"] },
  { time: "12:00", h: 12, m: 0, correct: "It is twelve o'clock", options: ["It is twelve o'clock", "It is twelve hours", "It is zero o'clock"] },
  { time: "3:05", h: 3, m: 5, correct: "It is five past three", options: ["It is five past three", "It is five to three", "It is three past five"] },
  { time: "8:35", h: 8, m: 35, correct: "It is twenty-five to nine", options: ["It is twenty-five to nine", "It is twenty-five past eight", "It is thirty-five past eight"] }
];
let timeIdx = 0;

function showThemes() {
  showScreen('englishThemesScreen');
  const container = document.getElementById('themesContainer'); container.innerHTML = '';
  Object.entries(THEMES).forEach(([key, t]) => {
    const btn = document.createElement('button'); btn.className = 'menu-btn'; btn.textContent = t.title;
    btn.onclick = () => { currentTheme = key; showModes(); };
    container.appendChild(btn);
  });
  const timeBtn = document.createElement('button');
  timeBtn.className = 'menu-btn'; timeBtn.textContent = 'Время';
  timeBtn.onclick = () => { showScreen('timeScreen'); loadTimeQuestion(); };
  container.appendChild(timeBtn);
}

function loadTimeQuestion() {
  if (timeIdx >= TIME_QUESTIONS.length) {
    document.getElementById('timeScreen').innerHTML = `<div class="big-emoji">🏆</div><div class="math-result-title">Ты знаешь время!</div><button class="math-start-btn" onclick="timeIdx=0; loadTimeQuestion()">Ещё раз</button><button class="math-back-btn" onclick="showThemes()">В меню</button>`;
    return;
  }
  const q = TIME_QUESTIONS[timeIdx];
  document.getElementById('timeText').textContent = q.time;
  document.getElementById('timeMsg').textContent = '';

  const clockFace = document.querySelector('#timeScreen .clock-face');
  clockFace.querySelectorAll('.clock-numbers, .clock-minutes').forEach(el => el.remove());
  const numContainer = document.createElement('div'); numContainer.className = 'clock-numbers';
  const minContainer = document.createElement('div'); minContainer.className = 'clock-minutes';

  for (let i = 1; i <= 12; i++) {
    const n = document.createElement('div'); n.className = 'clock-number'; n.textContent = i;
    const angle = i * 30;
    n.style.transform = `translate(-50%, -50%) rotate(${angle}deg) translateY(-82px) rotate(-${angle}deg)`;
    numContainer.appendChild(n);
  }
  for (let i = 0; i < 12; i++) {
    const m = document.createElement('div'); m.className = 'clock-minute'; m.textContent = i * 5;
    const angle = i * 30;
    m.style.transform = `translate(-50%, -50%) rotate(${angle}deg) translateY(-110px) rotate(-${angle}deg)`;
    minContainer.appendChild(m);
  }
  clockFace.appendChild(numContainer);
  clockFace.appendChild(minContainer);

  const hourAngle = (q.h % 12) * 30 + (q.m / 60) * 30;
  const minuteAngle = q.m * 6;
  document.getElementById('hourHand').style.transform = `rotate(${hourAngle}deg)`;
  document.getElementById('minuteHand').style.transform = `rotate(${minuteAngle}deg)`;

  const container = document.getElementById('timeOptions'); container.innerHTML = '';
  const opts = [...q.options].sort(() => Math.random() - 0.5);
  opts.forEach(o => {
    const b = document.createElement('button'); b.className = 'math-option-btn'; b.textContent = o;
    b.style.fontSize = '16px';
    b.onclick = () => {
      if (o === q.correct) {
        b.classList.add('correct'); ding(); confetti();
        document.getElementById('timeMsg').className = 'msg good'; document.getElementById('timeMsg').textContent = '🎉 Правильно!';
        setTimeout(() => { timeIdx++; loadTimeQuestion(); }, 1500);
      } else {
        b.classList.add('wrong'); document.getElementById('timeMsg').className = 'msg bad'; document.getElementById('timeMsg').textContent = 'Не совсем. Посмотри на циферблат!';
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
    msg.className = 'msg good'; msg.textContent = '🎉 Молодец! Правильно!'; ding(); confetti();
    setTimeout(startWritingGame, 1500);
  } else {
    msg.className = 'msg bad'; msg.textContent = 'Почти! Послушай еще раз и попробуй снова.';
    inp.style.borderColor = '#e53935'; setTimeout(() => inp.style.borderColor = '', 500);
  }
}

// ===================== АНГЛИЙСКИЙ: ИГРЫ =====================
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
function renderCompleteScreen(nextAction) {
  panel.innerHTML = `<div class="big-emoji">🏆</div><div class="word" style="color:#2e7d32; margin-top:20px;">Тема пройдена!</div><div class="translate">Ты выучил все слова в этой теме.</div><button class="btn" onclick="showModes()">Выбрать другой тренажер</button><button class="btn orange" onclick="${nextAction}">Ещё раз</button>`;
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
        answered = true; card.classList.add('correct'); msg.className = 'msg good'; msg.textContent = '🎉 Правильно!';
        ding(); learned().add(target.en); updProgress();
        if (!checkThemeComplete()) setTimeout(() => { if (mode === 'audio') renderAudio(); }, 1500);
        else setTimeout(()=>renderCompleteScreen('renderAudio()'), 1500);
      } else { card.classList.add('wrong'); msg.className = 'msg bad'; msg.textContent = 'Нет, послушай еще раз.'; addWrong(); setTimeout(() => card.classList.remove('wrong'), 500); }
    };
    container.appendChild(card);
  });
}

// ===================== МАТЕМАТИКА 1 КЛАСС =====================
let sostavScore = 0, sostavQIdx = 0, sostavTargetNum = 5;
const SOSTAV_PAIRS = {
  2: [[1,1],[0,2],[2,0]],
  3: [[1,2],[2,1],[0,3],[3,0]],
  4: [[1,3],[2,2],[3,1],[4,0],[0,4]],
  5: [[1,4],[2,3],[3,2],[4,1],[5,0],[0,5]],
  6: [[1,5],[2,4],[3,3],[4,2],[5,1],[6,0],[0,6]],
  7: [[1,6],[2,5],[3,4],[4,3],[5,2],[6,1],[7,0],[0,7]],
  8: [[1,7],[2,6],[3,5],[4,4],[5,3],[6,2],[7,1],[8,0],[0,8]],
  9: [[1,8],[2,7],[3,6],[4,5],[5,4],[6,3],[7,2],[8,1],[9,0],[0,9]]
};
function showSostavAll() {
  document.getElementById('math1Menu').style.display = 'none';
  document.getElementById('sostavAllScreen').style.display = 'block';
  const grid = document.getElementById('sostavAllGrid');
  grid.innerHTML = '';
  [2,3,4,5,6,7,8,9].forEach(n => {
    const col = document.createElement('div');
    col.className = 'sostav-all-col';
    let html = '<div class="sostav-all-col-title">Число ' + n + '</div>';
    SOSTAV_PAIRS[n].forEach(([a,b]) => {
      html += '<div class="sostav-all-row">' + a + ' + ' + b + ' = <b>' + (a+b) + '</b></div>';
    });
    col.innerHTML = html;
    col.onclick = () => startSostavTarget(n);
    grid.appendChild(col);
  });
}

function startSostavTarget(num) {
  sostavTargetNum = num;
  document.getElementById('sostavAllScreen').style.display = 'none';
  document.getElementById('sostavScreen').style.display = 'block';
  sostavScore = 0; sostavQIdx = 0;
  document.getElementById('sostavScoreText').textContent = '0';
  document.getElementById('sostavTarget').textContent = num;
  nextSostavTask();
}

function nextSostavTask() {
  sostavQIdx++; document.getElementById('sostavProgress').textContent = sostavQIdx;
  document.getElementById('sostavMsg').textContent = ''; document.getElementById('sostavPraise').classList.remove('show');
  document.getElementById('sostavTarget').textContent = sostavTargetNum;

  const pairs = SOSTAV_PAIRS[sostavTargetNum];
  const selectedCorrect = pairs.sort(() => Math.random() - 0.5).slice(0, 4);
  const wrongPairs = [];
  while (wrongPairs.length < 3) {
    const a = Math.floor(Math.random() * 8) + 1;
    const b = Math.floor(Math.random() * 8) + 1;
    if (a + b !== sostavTargetNum) wrongPairs.push([a, b]);
  }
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
      msg.className = 'msg good'; msg.textContent = '🎉 Правильно!'; ding(); sostavScore++;
      document.getElementById('sostavScoreText').textContent = sostavScore;
      if ([5, 7, 10].includes(sostavScore)) {
        const praise = document.getElementById('sostavPraise');
        praise.textContent = sostavScore === 10 ? '🏆 Просто молодчина!' : (sostavScore === 7 ? '🌟 Умница!' : '👍 Молодец!');
        praise.classList.add('show'); if (sostavScore === 10) confetti();
      }
      setTimeout(nextSostavTask, 1500);
    } else { msg.className = 'msg bad'; msg.textContent = 'Есть ошибки! Проверь ещё раз.'; }
  };
}

let sravniAnswer = '', sravniIdx = 0, sravniScore = 0;

function startSravni() {
  document.getElementById('math1Menu').style.display = 'none';
  document.getElementById('sravniScreen').style.display = 'block';
  sravniIdx = 0; sravniScore = 0;
  document.getElementById('sravniScore').textContent = '0';
  document.getElementById('sravniMsg').textContent = '';
  generateSravni();
}

function generateSravni() {
  sravniIdx++;
  document.getElementById('sravniProgress').textContent = sravniIdx;
  document.getElementById('sravniMsg').textContent = '';
  document.getElementById('sravniPraise').classList.remove('show');
  const type = Math.random() > 0.5; let left, right;
  if (type) {
    left = Math.floor(Math.random() * 10) + 1; right = Math.floor(Math.random() * 10) + 1;
    document.getElementById('sravniTask').textContent = `${left} ? ${right}`;
    sravniAnswer = left < right ? '<' : (left > right ? '>' : '=');
  } else {
    const a = Math.floor(Math.random() * 5) + 1, b = Math.floor(Math.random() * 5) + 1, sum = a + b;
    left = Math.floor(Math.random() * 10) + 1;
    if (Math.random() > 0.5) { document.getElementById('sravniTask').textContent = `${left} ? ${a} + ${b}`; sravniAnswer = left < sum ? '<' : (left > sum ? '>' : '='); }
    else { document.getElementById('sravniTask').textContent = `${a} + ${b} ? ${left}`; sravniAnswer = sum < left ? '<' : (sum > left ? '>' : '='); }
  }
}

function checkSravni(sign) {
  const msg = document.getElementById('sravniMsg');
  if (sign === sravniAnswer) {
    msg.className = 'msg good'; msg.textContent = '🎉 Правильно!';
    ding(); confetti();
    sravniScore++;
    document.getElementById('sravniScore').textContent = sravniScore;
    if ([5, 7, 10].includes(sravniScore)) {
      const p = document.getElementById('sravniPraise');
      p.textContent = sravniScore === 10 ? '🏆 Просто молодчина!' : (sravniScore === 7 ? '🌟 Умница!' : '👍 Молодец!');
      p.classList.add('show');
      if (sravniScore === 10) confetti();
    }
    setTimeout(() => generateSravni(), 1500);
  } else {
    msg.className = 'msg bad'; msg.textContent = 'Ой, не правильно.';
    setTimeout(() => { msg.textContent = ''; }, 1500);
  }
}

// ===================== ТРЕНИРОВКА НА 3 =====================
const DRILL3 = [
  { a: 1, op: '+', b: 3, ans: 4 }, { a: 10, op: '-', b: 3, ans: 7 },
  { a: 2, op: '+', b: 3, ans: 5 }, { a: 9, op: '-', b: 3, ans: 6 },
  { a: 3, op: '+', b: 3, ans: 6 }, { a: 8, op: '-', b: 3, ans: 5 },
  { a: 4, op: '+', b: 3, ans: 7 }, { a: 7, op: '-', b: 3, ans: 4 },
  { a: 5, op: '+', b: 3, ans: 8 }, { a: 6, op: '-', b: 3, ans: 3 },
  { a: 7, op: '+', b: 3, ans: 10 }, { a: 6, op: '+', b: 3, ans: 9 },
  { a: 5, op: '-', b: 3, ans: 2 }, { a: 8, op: '+', b: 3, ans: 11 },
  { a: 4, op: '-', b: 3, ans: 1 }, { a: 3, op: '-', b: 3, ans: 0 },
  { a: 7, op: '-', b: 3, ans: 4 }
];
let d3Idx = 0, d3Score = 0, d3Locked = false;

function startDrill3() {
  document.getElementById('math1Menu').style.display = 'none';
  document.getElementById('drill3Screen').style.display = 'block';
  d3Idx = 0; d3Score = 0;
  document.getElementById('d3Total').textContent = DRILL3.length;
  document.getElementById('d3Score').textContent = '0';
  loadDrill3();
}

function loadDrill3() {
  if (d3Idx >= DRILL3.length) {
    document.getElementById('drill3Screen').innerHTML = `
      <div class="big-emoji">🏆</div>
      <div class="math-result-title">Отлично! Тренировка на 3 пройдена!</div>
      <div class="math-result-score">Правильно: ${d3Score} из ${DRILL3.length}</div>
      <button class="math-start-btn" onclick="startDrill3()">Ещё раз</button>
      <button class="math-back-btn" onclick="backToMath1Menu()">← В меню</button>`;
    return;
  }
  d3Locked = false;
  document.getElementById('d3Praise').classList.remove('show');
  document.getElementById('d3Progress').textContent = d3Idx + 1;
  const q = DRILL3[d3Idx];
  document.getElementById('d3Task').textContent = `${q.a} ${q.op} ${q.b} = ?`;

  const opts = [q.ans];
  while (opts.length < 4) {
    let f = Math.max(0, q.ans + Math.floor(Math.random() * 7) - 3);
    if (!opts.includes(f)) opts.push(f);
  }
  opts.sort(() => Math.random() - 0.5);
  const box = document.getElementById('d3Options'); box.innerHTML = '';
  opts.forEach(o => {
    const b = document.createElement('button'); b.className = 'math-option-btn'; b.textContent = o;
    b.onclick = () => checkDrill3(o, q.ans, b);
    box.appendChild(b);
  });
}

function checkDrill3(u, correct, btn) {
  if (d3Locked) return;
  d3Locked = true;
  if (u === correct) {
    btn.classList.add('correct');
    d3Score++;
    document.getElementById('d3Score').textContent = d3Score;
    ding();
    if ([5, 7, 10].includes(d3Score)) {
      const el = document.getElementById('d3Praise');
      el.textContent = d3Score === 10 ? '🏆 Просто молодчина!' : (d3Score === 7 ? '🌟 Умница!' : '👍 Молодец!');
      el.classList.add('show');
      if (d3Score === 10) confetti();
    }
    setTimeout(() => { d3Idx++; loadDrill3(); }, 1000);
  } else {
    btn.classList.add('wrong');
    document.querySelectorAll('#d3Options .math-option-btn').forEach(x => {
      if (parseInt(x.textContent) === correct) x.classList.add('correct');
    });
    setTimeout(() => { d3Idx++; loadDrill3(); }, 1500);
  }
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
    for (let i = 1; i <= 10; i++) {
      if (mathOp === 'mul') html += '<div class="math-all-row">' + l + ' × ' + i + ' = <b>' + (l * i) + '</b></div>';
      else html += '<div class="math-all-row">' + (l * i) + ' : ' + l + ' = <b>' + i + '</b></div>';
    }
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
    if (!isMiss) { mathAns = m; q = (mathLvl * m) + ' : ' + mathLvl + ' = ?'; }
    else { mathAns = mathLvl; q = (mathLvl * m) + ' : ? = ' + m; }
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
function startMathMatch() {
  const mg = document.getElementById('mathMatchGrid'); const msg = document.getElementById('mathMatchMsg');
  mg.innerHTML = ''; msg.textContent = '';
  let selLeft = null, selRight = null, done = 0;
  const pairs = [], usedAnswers = new Set();
  while (pairs.length < 5) {
    const lvl = Math.floor(Math.random() * 8) + 2, mult = Math.floor(Math.random() * 10) + 1;
    let expr, ans;
    if (mathOp === 'mul') { expr = lvl + ' × ' + mult; ans = lvl * mult; }
    else { expr = (lvl * mult) + ' : ' + lvl; ans = mult; }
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

// ===================== ЗАДАЧИ =====================
const WORD_PROBLEMS = [
  { lvl: 1, text: "В одной коробке 6 карандашей. Сколько карандашей в 4 таких коробках?", a: 6, anim: '✏️', animCount: 4, ans: 24 },
  { lvl: 1, text: "За один день мама печёт 5 пирожков. Сколько пирожков она испечёт за 3 дня?", a: 5, anim: '🥧', animCount: 3, ans: 15 },
  { lvl: 1, text: "В классе 4 ряда парт, по 6 парт в каждом ряду. Сколько всего парт в классе?", a: 6, anim: '📚', animCount: 4, ans: 24 },
  { lvl: 2, text: "Купили 3 ручки по 5 рублей и 2 тетради по 10 рублей. Сколько всего денег потратили?", a: 5, anim: '✏️', animCount: 3, ans: 35, options: [35, 25, 40, 30] },
  { lvl: 2, text: "В саду росло 4 яблони. С каждой собрали по 8 кг яблок. Из 10 кг сварили варенье. Сколько кг яблок осталось?", a: 8, anim: '🍎', animCount: 4, ans: 22, options: [22, 32, 18, 12] },
  { lvl: 2, text: "На 3 полках по 8 книг. 5 книг взяли почитать. Сколько книг осталось?", a: 8, anim: '📖', animCount: 3, ans: 19, options: [19, 24, 29, 14] },
  { lvl: 2, text: "В магазине купили 4 альбома по 7 рублей и 1 ручку за 15 рублей. Сколько всего денег заплатили?", a: 7, anim: '🎨', animCount: 4, ans: 43, options: [43, 28, 38, 48] }
];
const WP_LEVEL1_COUNT = 3;
let currentWpIndex = 0, WP_TEMPLATE = '', wpScore = 0;

function showWordProblems() {
  const scr = document.getElementById('wordProblemsScreen');
  if (!WP_TEMPLATE) WP_TEMPLATE = scr.innerHTML;
  scr.innerHTML = WP_TEMPLATE;
  scr.style.display = 'block';
  document.getElementById('math4Menu').style.display = 'none';
  currentWpIndex = 0; wpScore = 0;
  loadWordProblem();
}

function loadWordProblem() {
  const container = document.getElementById('wpOptions'); container.innerHTML = '';
  document.getElementById('wpMsg').textContent = '';
  const nextBtn = document.getElementById('wpNextBtn'); if (nextBtn) nextBtn.style.display = 'none';
  const prob = WORD_PROBLEMS[currentWpIndex];
  const animBox = document.getElementById('wpAnimation'); animBox.innerHTML = '';

  const lvlTotal = prob.lvl === 1 ? WP_LEVEL1_COUNT : (WORD_PROBLEMS.length - WP_LEVEL1_COUNT);
  const lvlNum = prob.lvl === 1 ? currentWpIndex + 1 : (currentWpIndex - WP_LEVEL1_COUNT + 1);
  document.getElementById('wpLevelTitle').textContent = `Уровень ${prob.lvl} · Задача ${lvlNum} из ${lvlTotal} · Правильно: ${wpScore}`;

  for (let i = 0; i < prob.animCount; i++) {
    const row = document.createElement('div');
    row.style.display = 'flex'; row.style.gap = '2px'; row.style.marginRight = '10px'; row.style.marginBottom = '10px';
    for (let j = 0; j < prob.a; j++) {
      const item = document.createElement('div'); item.className = 'anim-item'; item.textContent = prob.anim;
      item.style.animationDelay = (i * 0.3 + j * 0.05) + 's'; row.appendChild(item);
    }
    animBox.appendChild(row);
  }

  document.getElementById('wpText').textContent = prob.text;

  let opts = prob.lvl === 1 ? [prob.ans] : [...prob.options];
  if (prob.lvl === 1) {
    while (opts.length < 4) { let f = Math.floor(Math.random() * 20) + 10; if (!opts.includes(f)) opts.push(f); }
  }
  opts.sort(() => Math.random() - 0.5);
  opts.forEach(o => {
    const b = document.createElement('button'); b.className = 'math-option-btn'; b.textContent = o;
    b.onclick = () => checkWpAns(o, prob.ans, b); container.appendChild(b);
  });
}

function checkWpAns(u, correct, btn) {
  if (btn.disabled) return;
  const msg = document.getElementById('wpMsg');
  if (u === correct) {
    btn.classList.add('correct'); msg.className = 'msg good'; msg.textContent = '🎉 Правильно!'; ding(); confetti();
    wpScore++;
    const nextBtn = document.getElementById('wpNextBtn');
    nextBtn.style.display = 'block';
    nextBtn.onclick = () => {
      currentWpIndex++;
      if (currentWpIndex === WP_LEVEL1_COUNT) {
        document.getElementById('wordProblemsScreen').innerHTML = `
          <div class="big-emoji">🌟</div>
          <div class="math-result-title">Уровень 1 пройден!</div>
          <button class="math-start-btn" onclick="document.getElementById('wordProblemsScreen').innerHTML = WP_TEMPLATE; currentWpIndex = ${WP_LEVEL1_COUNT}; loadWordProblem()">Перейти к Уровню 2</button>
          <button class="math-back-btn" onclick="showMath4()">← В меню</button>`;
      } else if (currentWpIndex >= WORD_PROBLEMS.length) {
        document.getElementById('wordProblemsScreen').innerHTML = `
          <div class="big-emoji">🏆</div><div class="math-result-title">Все задачи решены!</div>
          <button class="math-start-btn" onclick="showWordProblems()">Ещё раз</button>
          <button class="math-back-btn" onclick="showMath4()">← В меню</button>`;
      } else {
        loadWordProblem();
      }
    };
  } else {
    btn.classList.add('wrong'); btn.disabled = true; msg.className = 'msg bad'; msg.textContent = 'Ой, не правильно. Попробуй ещё.';
  }
}

// ===================== МЕРЫ ДЛИНЫ =====================
const LENGTH_QS = [
  { lvl: 1, q: "1 м = ? см", ans: 100, opts: [10, 100, 1000, 50] },
  { lvl: 1, q: "1 дм = ? см", ans: 10, opts: [10, 100, 5, 20] },
  { lvl: 1, q: "1 м = ? дм", ans: 10, opts: [10, 100, 50, 5] },
  { lvl: 1, q: "1 см = ? мм", ans: 10, opts: [10, 100, 5, 20] },
  { lvl: 1, q: "1 км = ? м", ans: 1000, opts: [10, 100, 1000, 500] },
  { lvl: 2, q: "3 м = ? см", ans: 300, opts: [30, 300, 3000, 100] },
  { lvl: 2, q: "50 дм = ? м", ans: 5, opts: [5, 50, 500, 10] },
  { lvl: 2, q: "2 м 40 см = ? см", ans: 240, opts: [24, 204, 240, 2400] },
  { lvl: 2, q: "1 км 200 м = ? м", ans: 1200, opts: [120, 1200, 1020, 2000] },
  { lvl: 2, q: "6 дм 5 см = ? см", ans: 65, opts: [56, 65, 605, 15] },
  { lvl: 3, q: "1 дм² = ? см²", ans: 100, opts: [10, 100, 1000, 20] },
  { lvl: 3, q: "1 м² = ? дм²", ans: 100, opts: [10, 100, 1000, 10000] },
  { lvl: 3, q: "1 см² = ? мм²", ans: 100, opts: [10, 100, 1000, 50] },
  { lvl: 3, q: "1 м² = ? см²", ans: 10000, opts: [100, 1000, 10000, 100000] },
  { lvl: 3, q: "2 дм² = ? см²", ans: 200, opts: [20, 200, 2000, 100] }
];
let lenIdx = 0;

function startLength() {
  document.getElementById('math4Menu').style.display = 'none';
  document.getElementById('lengthScreen').style.display = 'block';
  document.getElementById('lengthRefScreen').style.display = 'block';
  document.getElementById('lengthQuizScreen').style.display = 'none';
}

let lenScore = 0;

function startLengthQuiz() {
  document.getElementById('lengthRefScreen').style.display = 'none';
  document.getElementById('lengthQuizScreen').style.display = 'block';
  lenIdx = 0; lenScore = 0;
  renderLengthQuizUI();
  loadLengthQ();
}

function renderLengthQuizUI() {
  document.getElementById('lengthQuizScreen').innerHTML = `
    <div class="math-header-info">
      <span>Уровень <span id="lenLvlTitle">1</span> · Задание <span id="lenProgress">1</span> из <span id="lenTotal">${LENGTH_QS.length}</span></span>
      <span class="math-score-badge">Правильно: <span id="lenScore">0</span></span>
    </div>
    <div class="math-task" id="lengthTask">1 м = ? см</div>
    <div class="math-options" id="lengthOptions"></div>
    <div class="math-praise" id="lenPraise"></div>
    <div class="msg" id="lengthMsg"></div>
    <div id="lengthControls">
      <button class="math-back-btn" onclick="showMath4()">← Назад</button>
    </div>`;
  document.getElementById('lenScore').textContent = lenScore;
}

function loadLengthQ() {
  if (lenIdx >= LENGTH_QS.length) {
    document.getElementById('lengthQuizScreen').innerHTML = `
      <div class="big-emoji">🏆</div>
      <div class="math-result-title">Отлично! Все меры длины и площади пройдены!</div>
      <div class="math-result-score">Правильно: ${lenScore} из ${LENGTH_QS.length}</div>
      <button class="math-start-btn" onclick="startLengthQuiz()">Ещё раз</button>
      <button class="math-back-btn" onclick="showMath4()">← В меню</button>`;
    return;
  }
  const q = LENGTH_QS[lenIdx];
  document.getElementById('lenLvlTitle').textContent = q.lvl;
  document.getElementById('lenProgress').textContent = lenIdx + 1;
  document.getElementById('lenTotal').textContent = LENGTH_QS.length;
  document.getElementById('lenScore').textContent = lenScore;
  document.getElementById('lengthTask').textContent = q.q;
  document.getElementById('lengthMsg').textContent = '';
  document.getElementById('lenPraise').classList.remove('show');
  const container = document.getElementById('lengthOptions'); container.innerHTML = '';
  const opts = [...q.opts].sort(() => Math.random() - 0.5);
  opts.forEach(o => {
    const b = document.createElement('button'); b.className = 'math-option-btn'; b.textContent = o;
    b.onclick = () => {
      if (o === q.ans) {
        b.classList.add('correct'); ding(); confetti();
        lenScore++;
        document.getElementById('lenScore').textContent = lenScore;
        document.getElementById('lengthMsg').className = 'msg good'; document.getElementById('lengthMsg').textContent = '🎉 Правильно!';
        if ([5, 7, 10].includes(lenScore)) {
          const p = document.getElementById('lenPraise');
          p.textContent = lenScore === 10 ? '🏆 Просто молодчина!' : (lenScore === 7 ? '🌟 Умница!' : '👍 Молодец!');
          p.classList.add('show'); if (lenScore === 10) confetti();
        }
        setTimeout(() => {
          const nextQ = LENGTH_QS[lenIdx + 1];
          if (nextQ && nextQ.lvl !== q.lvl) {
            lenIdx++;
            document.getElementById('lengthQuizScreen').innerHTML = `
              <div class="big-emoji">🌟</div>
              <div class="math-result-title">Уровень ${q.lvl} пройден!</div>
              <button class="math-start-btn" onclick="renderLengthQuizUI(); loadLengthQ()">Перейти к Уровню ${nextQ.lvl}</button>
              <button class="math-back-btn" onclick="showMath4()">← В меню</button>`;
          } else {
            lenIdx++;
            loadLengthQ();
          }
        }, 1500);
      } else {
        b.classList.add('wrong'); document.getElementById('lengthMsg').className = 'msg bad'; document.getElementById('lengthMsg').textContent = 'Попробуй ещё.';
      }
    };
    container.appendChild(b);
  });
}
// ===================== МЕРЫ ВЕСА =====================
const WEIGHT_QS = [
  { lvl: 1, q: "1 кг = ? г", ans: 1000, opts: [10, 100, 1000, 500] },
  { lvl: 1, q: "1 ц = ? кг", ans: 100, opts: [10, 100, 1000, 50] },
  { lvl: 1, q: "1 т = ? кг", ans: 1000, opts: [10, 100, 1000, 10000] },
  { lvl: 1, q: "1 т = ? ц", ans: 10, opts: [10, 100, 1000, 5] },
  { lvl: 2, q: "2 кг = ? г", ans: 2000, opts: [20, 200, 2000, 20000] },
  { lvl: 2, q: "3 т = ? кг", ans: 3000, opts: [30, 300, 3000, 30000] },
  { lvl: 2, q: "5 ц = ? кг", ans: 500, opts: [5, 50, 500, 5000] },
  { lvl: 2, q: "1 кг 250 г = ? г", ans: 1250, opts: [125, 1250, 1025, 250] },
  { lvl: 3, q: "В одной коробке 2 кг конфет. Сколько кг в 5 коробках?", ans: 10, opts: [7, 10, 15, 20] },
  { lvl: 3, q: "Купили 3 кг картофеля и 2 кг моркови. Сколько всего кг?", ans: 5, opts: [1, 5, 6, 25] },
  { lvl: 3, q: "В мешке 50 кг сахара. Продали 20 кг. Сколько осталось?", ans: 30, opts: [20, 30, 70, 40] }
];
let weightIdx = 0, weightScore = 0;

function startWeight() {
  document.getElementById('math4Menu').style.display = 'none';
  document.getElementById('weightScreen').style.display = 'block';
  document.getElementById('weightRefScreen').style.display = 'block';
  document.getElementById('weightQuizScreen').style.display = 'none';
}

function startWeightQuiz() {
  document.getElementById('weightRefScreen').style.display = 'none';
  document.getElementById('weightQuizScreen').style.display = 'block';
  weightIdx = 0; weightScore = 0;
  renderWeightQuizUI();
  loadWeightQ();
}

function renderWeightQuizUI() {
  document.getElementById('weightQuizScreen').innerHTML = `
    <div class="math-header-info">
      <span>Уровень <span id="wtLvlTitle">1</span> · Задание <span id="wtProgress">1</span> из <span id="wtTotal">${WEIGHT_QS.length}</span></span>
      <span class="math-score-badge">Правильно: <span id="wtScore">0</span></span>
    </div>
    <div class="math-task" id="weightTask">1 кг = ? г</div>
    <div class="math-options" id="weightOptions"></div>
    <div class="math-praise" id="wtPraise"></div>
    <div class="msg" id="weightMsg"></div>
    <div><button class="math-back-btn" onclick="showMath4()">← Назад</button></div>`;
  document.getElementById('wtScore').textContent = weightScore;
}

function loadWeightQ() {
  if (weightIdx >= WEIGHT_QS.length) {
    document.getElementById('weightQuizScreen').innerHTML = `
      <div class="big-emoji">🏆</div>
      <div class="math-result-title">Отлично! Меры веса пройдены!</div>
      <div class="math-result-score">Правильно: ${weightScore} из ${WEIGHT_QS.length}</div>
      <button class="math-start-btn" onclick="startWeightQuiz()">Ещё раз</button>
      <button class="math-back-btn" onclick="showMath4()">← В меню</button>`;
    return;
  }
  const q = WEIGHT_QS[weightIdx];
  document.getElementById('wtLvlTitle').textContent = q.lvl;
  document.getElementById('wtProgress').textContent = weightIdx + 1;
  document.getElementById('wtTotal').textContent = WEIGHT_QS.length;
  document.getElementById('wtScore').textContent = weightScore;
  document.getElementById('weightTask').textContent = q.q;
  document.getElementById('weightMsg').textContent = '';
  document.getElementById('wtPraise').classList.remove('show');
  const container = document.getElementById('weightOptions'); container.innerHTML = '';
  const opts = [...q.opts].sort(() => Math.random() - 0.5);
  opts.forEach(o => {
    const b = document.createElement('button'); b.className = 'math-option-btn'; b.textContent = o;
    b.onclick = () => {
      if (o === q.ans) {
        b.classList.add('correct'); ding(); confetti();
        weightScore++;
        document.getElementById('wtScore').textContent = weightScore;
        document.getElementById('weightMsg').className = 'msg good';
        document.getElementById('weightMsg').textContent = '🎉 Правильно!';
        if ([5, 7, 10].includes(weightScore)) {
          const p = document.getElementById('wtPraise');
          p.textContent = weightScore === 10 ? '🏆 Просто молодчина!' : (weightScore === 7 ? '🌟 Умница!' : '👍 Молодец!');
          p.classList.add('show');
          if (weightScore === 10) confetti();
        }
        setTimeout(() => {
          const nextQ = WEIGHT_QS[weightIdx + 1];
          if (nextQ && nextQ.lvl !== q.lvl) {
            weightIdx++;
            document.getElementById('weightQuizScreen').innerHTML = `
              <div class="big-emoji">🌟</div>
              <div class="math-result-title">Уровень ${q.lvl} пройден!</div>
              <button class="math-start-btn" onclick="renderWeightQuizUI(); loadWeightQ()">Перейти к Уровню ${nextQ.lvl}</button>
              <button class="math-back-btn" onclick="showMath4()">← В меню</button>`;
          } else {
            weightIdx++;
            loadWeightQ();
          }
        }, 1500);
      } else {
        b.classList.add('wrong');
        document.getElementById('weightMsg').className = 'msg bad';
        document.getElementById('weightMsg').textContent = 'Попробуй ещё.';
      }
    };
    container.appendChild(b);
  });
}
// ===================== ЧАСЫ (РУССКИЙ) =====================
const RU_CLOCK_QUESTIONS = [
  { time: "5:15", correct: "пятнадцать минут шестого / четверть шестого", options: ["пятнадцать минут шестого / четверть шестого", "пятнадцать минут пятого", "без пятнадцати пять"] },
  { time: "6:50", correct: "без десяти семь", options: ["без десяти семь", "десять минут седьмого", "без десяти шесть"] },
  { time: "3:30", correct: "половина четвёртого", options: ["половина третьего", "половина четвёртого", "три тридцать"] },
  { time: "8:00", correct: "восемь часов", options: ["восемь часов", "ровно восемь", "половина восьмого"] },
  { time: "9:45", correct: "без пятнадцати десять", options: ["без пятнадцати десять", "четверть десятого", "без пятнадцати девять"] },
  { time: "1:15", correct: "пятнадцать минут второго / четверть второго", options: ["пятнадцать минут второго / четверть второго", "пятнадцать минут первого", "без пятнадцати два"] },
  { time: "2:30", correct: "половина третьего", options: ["половина третьего", "половина второго", "два тридцать"] },
  { time: "4:40", correct: "без двадцати пять", options: ["без двадцати пять", "двадцать минут пятого", "без двадцати четыре"] },
  { time: "7:05", correct: "пять минут восьмого", options: ["пять минут восьмого", "пять минут седьмого", "без пяти восемь"] },
  { time: "11:55", correct: "без пяти двенадцать", options: ["без пяти двенадцать", "пять минут двенадцатого", "без пяти одиннадцать"] },
  { time: "12:00", correct: "двенадцать часов", options: ["двенадцать часов", "ровно полдень", "половина двенадцатого"] },
  { time: "6:20", correct: "двадцать минут седьмого", options: ["двадцать минут седьмого", "двадцать минут шестого", "без двадцати семь"] },
  { time: "9:10", correct: "десять минут десятого", options: ["десять минут десятого", "десять минут девятого", "без десяти десять"] },
  { time: "3:45", correct: "без пятнадцати четыре", options: ["без пятнадцати четыре", "четверть четвёртого", "без пятнадцати три"] }
];
let ruClockIdx = 0;

function showClockRussian() {
  document.getElementById('math4Menu').style.display = 'none';
  document.getElementById('clockRussianScreen').style.display = 'block';
  ruClockIdx = 0;
  loadRuClockQ();
}

function loadRuClockQ() {
  if (ruClockIdx >= RU_CLOCK_QUESTIONS.length) {
    document.getElementById('clockRussianScreen').innerHTML = `<div class="big-emoji">🏆</div><div class="math-result-title">Отлично! Ты знаешь часы!</div><button class="math-start-btn" onclick="ruClockIdx=0; loadRuClockQ()">Ещё раз</button><button class="math-back-btn" onclick="showMath4()">В меню</button>`;
    return;
  }
  const q = RU_CLOCK_QUESTIONS[ruClockIdx];
  document.getElementById('ruClockDigital').textContent = q.time;
  document.getElementById('ruClockMsg').textContent = '';

  const clockFace = document.querySelector('#clockRussianScreen .clock-face');
  clockFace.querySelectorAll('.clock-numbers, .clock-minutes').forEach(el => el.remove());
  const numContainer = document.createElement('div'); numContainer.className = 'clock-numbers';
  const minContainer = document.createElement('div'); minContainer.className = 'clock-minutes';

  for (let i = 1; i <= 12; i++) {
    const n = document.createElement('div'); n.className = 'clock-number'; n.textContent = i;
    const angle = i * 30;
    n.style.transform = `translate(-50%, -50%) rotate(${angle}deg) translateY(-82px) rotate(-${angle}deg)`;
    numContainer.appendChild(n);
  }
  for (let i = 0; i < 12; i++) {
    const m = document.createElement('div'); m.className = 'clock-minute'; m.textContent = i * 5;
    const angle = i * 30;
    m.style.transform = `translate(-50%, -50%) rotate(${angle}deg) translateY(-110px) rotate(-${angle}deg)`;
    minContainer.appendChild(m);
  }
  clockFace.appendChild(numContainer);
  clockFace.appendChild(minContainer);

  const [h, m] = q.time.split(':').map(Number);
  const hourAngle = (h % 12) * 30 + (m / 60) * 30;
  const minuteAngle = m * 6;
  document.getElementById('ruHourHand').style.transform = `rotate(${hourAngle}deg)`;
  document.getElementById('ruMinuteHand').style.transform = `rotate(${minuteAngle}deg)`;

  const container = document.getElementById('ruClockOptions'); container.innerHTML = '';
  const opts = [...q.options].sort(() => Math.random() - 0.5);
  opts.forEach(o => {
    const b = document.createElement('button'); b.className = 'math-option-btn'; b.textContent = o;
    b.style.fontSize = '16px';
    b.onclick = () => {
      if (o === q.correct) {
        b.classList.add('correct'); ding(); confetti();
        document.getElementById('ruClockMsg').className = 'msg good'; document.getElementById('ruClockMsg').textContent = '🎉 Правильно!';
        setTimeout(() => { ruClockIdx++; loadRuClockQ(); }, 1500);
      } else {
        b.classList.add('wrong'); document.getElementById('ruClockMsg').className = 'msg bad'; document.getElementById('ruClockMsg').textContent = 'Попробуй ещё.';
      }
    };
    container.appendChild(b);
  });
}

// ===================== ЗАПУСК =====================
document.getElementById('testVoice').onclick = () => { localStorage.setItem('tts_voice_name', document.getElementById('voiceSelect').value); speak('cat, dog'); };
document.getElementById('voiceSelect').onchange = () => { localStorage.setItem('tts_voice_name', document.getElementById('voiceSelect').value); speak('bird'); };
document.querySelectorAll('.math-toggle-btn[data-op]').forEach(btn => { btn.onclick = () => { mathOp = btn.dataset.op; document.querySelectorAll('.math-toggle-btn[data-op]').forEach(b => b.classList.remove('active')); btn.classList.add('active'); buildAllTable(); }; });
document.querySelectorAll('.math-toggle-btn[data-mode]').forEach(btn => { btn.onclick = () => { mathMode = btn.dataset.mode; document.querySelectorAll('.math-toggle-btn[data-mode]').forEach(b => b.classList.remove('active')); btn.classList.add('active'); document.getElementById('mathStartBtn').textContent = mathMode === 'train' ? 'Начать тренировку' : 'Начать игру'; }; });
document.getElementById('mathAllStartBtn').onclick = () => showMathScreen('levels');
document.getElementById('mathLevelsBackToTable').onclick = () => showMathScreen('alltable');
document.getElementById('mathStartBtn').onclick = () => { if (mathMode === 'train') startMathGame(); else { startMathMatch(); showMathScreen('match'); } };
document.getElementById('mathGameAbort').onclick = () => showMathScreen('levels');
document.getElementById('mathRestartBtn').onclick = startMathGame;
document.getElementById('mathResultBackBtn').onclick = () => showMathScreen('levels');
document.getElementById('mathMatchBackBtn').onclick = () => showMathScreen('levels');

initVoices();
showScreen('gradeScreen');
// ===================== ТРЕНИРОВКА НА ЧИСЛО (1 КЛАСС) =====================
let drillNum = 3, dnIdx = 0, dnScore = 0, dnLocked = false, dnList = [];

function showDrillChoose() {
  showScreen('mathScreen');
  ['math1Menu','math4Menu','math4Block','sostavScreen','sostavAllScreen','sravniScreen','drill3Screen','drillChooseScreen','drillNumScreen','wordProblemsScreen','lengthScreen','weightScreen','weightQuizScreen','clockRussianScreen','mathSoonScreen'].forEach(id => {
    const el = document.getElementById(id); if (el) el.style.display = 'none';
  });
  document.getElementById('drillChooseScreen').style.display = 'block';
  const grid = document.getElementById('drillChooseGrid');
  grid.innerHTML = '';
  for (let i = 1; i <= 9; i++) {
    const b = document.createElement('button');
    b.className = 'math-level-btn';
    b.textContent = i;
    b.onclick = () => startDrillNum(i);
    grid.appendChild(b);
  }
}

function renderDrillNumUI() {
  document.getElementById('drillNumScreen').innerHTML =
    '<div class="math-header-info">' +
      '<span>Пример <span id="dnProgress">1</span> из <span id="dnTotal">10</span></span>' +
      '<span class="math-score-badge">Правильно: <span id="dnScore">0</span></span>' +
    '</div>' +
    '<div class="math-task" id="dnTask">1 + 1 = ?</div>' +
    '<div class="math-options" id="dnOptions"></div>' +
    '<div class="math-praise" id="dnPraise"></div>' +
    '<button class="math-back-btn" onclick="showDrillChoose()">← Прервать</button>';
}

function startDrillNum(num) {
  renderDrillNumUI();
  drillNum = num;
  dnIdx = 0; dnScore = 0; dnLocked = false;
  dnList = (MATH_BASE[num] || []).slice();
  if (dnList.length === 0) {
    dnList = [];
    for (let i = 1; i <= 9; i++) {
      dnList.push({ a: i, op: '+', b: num, ans: i + num });
      if (i + num <= 10) dnList.push({ a: i + num, op: '-', b: num, ans: i });
    }
    dnList.sort(() => Math.random() - 0.5);
    dnList = dnList.slice(0, 15);
  } else {
    dnList.sort(() => Math.random() - 0.5);
  }
  document.getElementById('dnTotal').textContent = dnList.length;
  document.getElementById('dnScore').textContent = '0';
  showScreen('mathScreen');
  document.getElementById('drillChooseScreen').style.display = 'none';
  document.getElementById('drillNumScreen').style.display = 'block';
  loadDrillNum();
}

function loadDrillNum() {
  if (dnIdx >= dnList.length) {
    document.getElementById('drillNumScreen').innerHTML = `
      <div class="big-emoji">🏆</div>
      <div class="math-result-title">Отлично! Тренировка на ${drillNum} пройдена!</div>
      <div class="math-result-score">Правильно: ${dnScore} из ${dnList.length}</div>
      <button class="math-start-btn" onclick="startDrillNum(${drillNum})">Ещё раз</button>
      <button class="math-back-btn" onclick="showDrillChoose()">← В меню</button>`;
    return;
  }
  dnLocked = false;
  document.getElementById('dnPraise').classList.remove('show');
  document.getElementById('dnProgress').textContent = dnIdx + 1;
  const q = dnList[dnIdx];
  document.getElementById('dnTask').textContent = `${q.a} ${q.op} ${q.b} = ?`;
  const opts = [q.ans];
  while (opts.length < 4) {
    let f = Math.max(0, q.ans + Math.floor(Math.random() * 7) - 3);
    if (!opts.includes(f)) opts.push(f);
  }
  opts.sort(() => Math.random() - 0.5);
  const box = document.getElementById('dnOptions'); box.innerHTML = '';
  opts.forEach(o => {
    const b = document.createElement('button'); b.className = 'math-option-btn'; b.textContent = o;
    b.onclick = () => checkDrillNum(o, q.ans, b);
    box.appendChild(b);
  });
}

function checkDrillNum(u, correct, btn) {
  if (dnLocked) return;
  dnLocked = true;
  if (u === correct) {
    btn.classList.add('correct');
    dnScore++;
    document.getElementById('dnScore').textContent = dnScore;
    ding();
    if ([5, 7, 10].includes(dnScore)) {
      const el = document.getElementById('dnPraise');
      el.textContent = dnScore === 10 ? '🏆 Просто молодчина!' : (dnScore === 7 ? '🌟 Умница!' : '👍 Молодец!');
      el.classList.add('show');
      if (dnScore === 10) confetti();
    }
    setTimeout(() => { dnIdx++; loadDrillNum(); }, 1000);
  } else {
    btn.classList.add('wrong');
    document.querySelectorAll('#dnOptions .math-option-btn').forEach(x => {
      if (parseInt(x.textContent) === correct) x.classList.add('correct');
    });
    setTimeout(() => { dnIdx++; loadDrillNum(); }, 1500);
  }
}

// ===================== НОВОГОДНЕЕ НАСТРОЕНИЕ =====================
let snowInterval = null;

let snowTimer = null;

function toggleNewYear() {
  const on = document.body.classList.toggle('new-year');
  const btn = document.getElementById('newYearBtn');
  if (btn) btn.classList.toggle('active', on);
  if (on) startSnow(); else stopSnow();
}

function createSnowflake() {
  const decor = document.getElementById('nyDecor');
  if (!decor) return;
  const s = document.createElement('div');
  s.className = 'snowflake';
  s.textContent = Math.random() > 0.5 ? '❄️' : '❄';
  s.style.left = (Math.random() * 96) + 'vw';
  s.style.fontSize = (14 + Math.random() * 18) + 'px';
  s.style.animationDuration = (4 + Math.random() * 4) + 's';
  decor.appendChild(s);
  setTimeout(() => s.remove(), 8500);
}

function startSnow() {
  stopSnow();
  for (let i = 0; i < 15; i++) setTimeout(createSnowflake, i * 150);
  snowTimer = setInterval(createSnowflake, 250);
}

function stopSnow() {
  if (snowTimer) { clearInterval(snowTimer); snowTimer = null; }
  document.querySelectorAll('.snowflake').forEach(el => el.remove());
}
// ===================== ГРАММАТИКА: PRESENT SIMPLE =====================
const GRAMMAR = {
  choose: [
    { sentence: 'I ___ milk every day.', options: ['drink', 'drinks', 'drinking'], answer: 'drink', audio: 'I drink milk every day.', ru: 'Я пью молоко каждый день.' },
    { sentence: 'He ___ to school.', options: ['go', 'goes', 'going'], answer: 'goes', audio: 'He goes to school.', ru: 'Он ходит в школу.' },
    { sentence: 'She ___ apples.', options: ['like', 'likes', 'liking'], answer: 'likes', audio: 'She likes apples.', ru: 'Она любит яблоки.' },
    { sentence: 'We ___ football.', options: ['play', 'plays', 'playing'], answer: 'play', audio: 'We play football.', ru: 'Мы играем в футбол.' },
    { sentence: 'They ___ TV in the evening.', options: ['watch', 'watches', 'watching'], answer: 'watch', audio: 'They watch TV in the evening.', ru: 'Они смотрят телевизор вечером.' },
    { sentence: 'My cat ___ fish.', options: ['eat', 'eats', 'eating'], answer: 'eats', audio: 'My cat eats fish.', ru: 'Мой кот ест рыбу.' },
    { sentence: 'You ___ English.', options: ['speak', 'speaks', 'speaking'], answer: 'speak', audio: 'You speak English.', ru: 'Ты говоришь по-английски.' },
    { sentence: 'It ___ in winter.', options: ['snow', 'snows', 'snowing'], answer: 'snows', audio: 'It snows in winter.', ru: 'Зимой идёт снег.' },
    { sentence: 'I ___ not like coffee.', options: ['do', 'does', 'did'], answer: 'do', audio: 'I do not like coffee.', ru: 'Я не люблю кофе.' },
    { sentence: 'She ___ not play football.', options: ['do', 'does', 'did'], answer: 'does', audio: 'She does not play football.', ru: 'Она не играет в футбол.' },
    { sentence: '___ you like ice cream?', options: ['Do', 'Does', 'Is'], answer: 'Do', audio: 'Do you like ice cream?', ru: 'Ты любишь мороженое?' },
    { sentence: '___ he read books?', options: ['Do', 'Does', 'Is'], answer: 'Does', audio: 'Does he read books?', ru: 'Он читает книги?' },
    { sentence: 'They ___ not go to school on Sunday.', options: ['do', 'does', 'are'], answer: 'do', audio: 'They do not go to school on Sunday.', ru: 'Они не ходят в школу в воскресенье.' },
    { sentence: '___ she swim well?', options: ['Do', 'Does', 'Is'], answer: 'Does', audio: 'Does she swim well?', ru: 'Она хорошо плавает?' },
    { sentence: 'He ___ not watch TV.', options: ['do', 'does', 'is'], answer: 'does', audio: 'He does not watch TV.', ru: 'Он не смотрит телевизор.' }
  ],
  build: [
    { words: ['I', 'drink', 'milk'], answer: 'I drink milk.', audio: 'I drink milk.', ru: 'Я пью молоко.' },
    { words: ['He', 'goes', 'to', 'school'], answer: 'He goes to school.', audio: 'He goes to school.', ru: 'Он ходит в школу.' },
    { words: ['She', 'likes', 'apples'], answer: 'She likes apples.', audio: 'She likes apples.', ru: 'Она любит яблоки.' },
    { words: ['We', 'play', 'football'], answer: 'We play football.', audio: 'We play football.', ru: 'Мы играем в футбол.' },
    { words: ['They', 'watch', 'TV'], answer: 'They watch TV.', audio: 'They watch TV.', ru: 'Они смотрят телевизор.' },
    { words: ['My', 'cat', 'eats', 'fish'], answer: 'My cat eats fish.', audio: 'My cat eats fish.', ru: 'Мой кот ест рыбу.' },
    { words: ['Do', 'you', 'like', 'ice cream?'], answer: 'Do you like ice cream?', audio: 'Do you like ice cream?', ru: 'Ты любишь мороженое?' },
    { words: ['Does', 'he', 'read', 'books?'], answer: 'Does he read books?', audio: 'Does he read books?', ru: 'Он читает книги?' },
    { words: ['I', "don't", 'like', 'coffee'], answer: "I don't like coffee.", audio: "I don't like coffee.", ru: 'Я не люблю кофе.' },
    { words: ['She', "doesn't", 'play', 'football'], answer: "She doesn't play football.", audio: "She doesn't play football.", ru: 'Она не играет в футбол.' }
  ],
  error: [
    { wrong: 'He drink milk.', options: ['He drinks milk.', 'He drink milk.', 'He drinking milk.'], answer: 'He drinks milk.', audio: 'He drinks milk.', ru: 'Он пьёт молоко.' },
    { wrong: 'She like apples.', options: ['She likes apples.', 'She like apples.', 'She liking apples.'], answer: 'She likes apples.', audio: 'She likes apples.', ru: 'Она любит яблоки.' },
    { wrong: 'They goes to school.', options: ['They go to school.', 'They goes to school.', 'They going to school.'], answer: 'They go to school.', audio: 'They go to school.', ru: 'Они ходят в школу.' },
    { wrong: "I doesn't like coffee.", options: ["I don't like coffee.", "I doesn't like coffee.", "I not like coffee."], answer: "I don't like coffee.", audio: "I don't like coffee.", ru: 'Я не люблю кофе.' },
    { wrong: 'Do he read books?', options: ['Does he read books?', 'Do he read books?', 'Is he read books?'], answer: 'Does he read books?', audio: 'Does he read books?', ru: 'Он читает книги?' },
    { wrong: 'Does you like ice cream?', options: ['Do you like ice cream?', 'Does you like ice cream?', 'Are you like ice cream?'], answer: 'Do you like ice cream?', audio: 'Do you like ice cream?', ru: 'Ты любишь мороженое?' },
    { wrong: 'My cat eat fish.', options: ['My cat eats fish.', 'My cat eat fish.', 'My cat eating fish.'], answer: 'My cat eats fish.', audio: 'My cat eats fish.', ru: 'Мой кот ест рыбу.' },
    { wrong: 'We plays football.', options: ['We play football.', 'We plays football.', 'We playing football.'], answer: 'We play football.', audio: 'We play football.', ru: 'Мы играем в футбол.' }
  ]
};

let gcIdx = 0, gcScore = 0, gcLocked = false, currentChoose = null;
let gbIdx = 0, gbScore = 0, gbCurrent = [], currentBuild = null;
let geIdx = 0, geScore = 0, geLocked = false, currentError = null;

function showGrammar() {
  showScreen('grammarScreen');
  showGrammarMenu();
}

function showGrammarMenu() {
  document.getElementById('grammarMenu').style.display = 'block';
  const c = document.getElementById('grammarContent');
  c.style.display = 'none';
  c.innerHTML = '';
}

function openGrammarRule() {
  document.getElementById('grammarMenu').style.display = 'none';
  const c = document.getElementById('grammarContent');
  c.style.display = 'block';
  c.innerHTML =
    '<div class="hint-line">Present Simple — простое настоящее время</div>' +
    '<table class="g-rule-table">' +
      '<tr><th>Утверждение</th><th>Отрицание</th><th>Вопрос</th></tr>' +
      '<tr>' +
        '<td>I drink<br>You drink<br>He drink<b>s</b><br>She drink<b>s</b><br>It drink<b>s</b><br>We drink<br>You drink<br>They drink</td>' +
        '<td>I <b>don\'t</b> drink<br>You <b>don\'t</b> drink<br>He <b>doesn\'t</b> drink<br>She <b>doesn\'t</b> drink<br>It <b>doesn\'t</b> drink<br>We <b>don\'t</b> drink<br>You <b>don\'t</b> drink<br>They <b>don\'t</b> drink</td>' +
        '<td><b>Do</b> I drink?<br><b>Do</b> you drink?<br><b>Does</b> he drink?<br><b>Does</b> she drink?<br><b>Does</b> it drink?<br><b>Do</b> we drink?<br><b>Do</b> you drink?<br><b>Do</b> they drink?</td>' +
      '</tr>' +
    '</table>' +
    '<div class="hint-line">Запомни: he / she / it → +s; отрицание и вопрос → do / does.</div>' +
    '<button class="math-back-btn" onclick="showGrammarMenu()">← К разделам</button>';
}

function startGrammarChoose() {
  document.getElementById('grammarMenu').style.display = 'none';
  const c = document.getElementById('grammarContent');
  c.style.display = 'block';
  gcIdx = 0; gcScore = 0; gcLocked = false;
  loadGrammarChoose();
}

function loadGrammarChoose() {
  const c = document.getElementById('grammarContent');
  if (gcIdx >= GRAMMAR.choose.length) {
    c.innerHTML =
      '<div class="big-emoji">🏆</div>' +
      '<div class="math-result-title">Отлично! Тренировка пройдена!</div>' +
      '<div class="math-result-score">Правильно: ' + gcScore + ' из ' + GRAMMAR.choose.length + '</div>' +
      '<button class="math-start-btn" onclick="startGrammarChoose()">Ещё раз</button>' +
      '<button class="math-back-btn" onclick="showGrammarMenu()">← К разделам</button>';
    return;
  }
  const q = GRAMMAR.choose[gcIdx];
  currentChoose = q;
  gcLocked = false;
  c.innerHTML =
    '<div class="math-header-info"><span>Задание ' + (gcIdx + 1) + ' из ' + GRAMMAR.choose.length + '</span><span class="math-score-badge">Правильно: ' + gcScore + '</span></div>' +
    '<div class="g-sentence">' + q.sentence.replace('___', '<span class="blank">___</span>') + '</div>' +
    '<div id="gOptions"></div>' +
    '<div class="msg" id="gMsg"></div>' +
    '<div class="g-translation" id="gTrans"></div>' +
    '<button class="math-start-btn" id="gNext" style="display:none" onclick="nextGrammarChoose()">Дальше</button>' +
    '<button class="math-back-btn" onclick="showGrammarMenu()">← К разделам</button>';
  const opts = document.getElementById('gOptions');
  q.options.forEach(opt => {
    const b = document.createElement('button');
    b.className = 'g-option-btn';
    b.textContent = opt;
    b.onclick = () => checkGrammarChoose(opt, b);
    opts.appendChild(b);
  });
}

function checkGrammarChoose(opt, btn) {
  if (gcLocked) return;
  gcLocked = true;
  const q = currentChoose;
  const msg = document.getElementById('gMsg');
  if (opt === q.answer) {
    btn.classList.add('correct');
    gcScore++;
    ding();
    speak(q.audio, null);
    msg.className = 'msg good';
    msg.textContent = '🎉 Правильно!';
    if ([5, 7, 10].includes(gcScore)) confetti();
  } else {
    btn.classList.add('wrong');
    msg.className = 'msg bad';
    msg.textContent = 'Правильный ответ: ' + q.answer;
    document.querySelectorAll('#gOptions .g-option-btn').forEach(x => {
      if (x.textContent === q.answer) x.classList.add('correct');
    });
  }
  document.getElementById('gTrans').textContent = q.ru;
  document.getElementById('gNext').style.display = 'block';
}

function nextGrammarChoose() {
  gcIdx++;
  loadGrammarChoose();
}

function startGrammarBuild() {
  document.getElementById('grammarMenu').style.display = 'none';
  const c = document.getElementById('grammarContent');
  c.style.display = 'block';
  gbIdx = 0; gbScore = 0; gbCurrent = [];
  loadGrammarBuild();
}

function loadGrammarBuild() {
  const c = document.getElementById('grammarContent');
  if (gbIdx >= GRAMMAR.build.length) {
    c.innerHTML =
      '<div class="big-emoji">🏆</div>' +
      '<div class="math-result-title">Отлично! Тренировка пройдена!</div>' +
      '<div class="math-result-score">Правильно: ' + gbScore + ' из ' + GRAMMAR.build.length + '</div>' +
      '<button class="math-start-btn" onclick="startGrammarBuild()">Ещё раз</button>' +
      '<button class="math-back-btn" onclick="showGrammarMenu()">← К разделам</button>';
    return;
  }
  const q = GRAMMAR.build[gbIdx];
  currentBuild = q;
  gbCurrent = [];
  const shuffled = q.words.slice().sort(() => Math.random() - 0.5);
  c.innerHTML =
    '<div class="math-header-info"><span>Задание ' + (gbIdx + 1) + ' из ' + GRAMMAR.build.length + '</span><span class="math-score-badge">Правильно: ' + gbScore + '</span></div>' +
    '<div class="g-translation">Собери предложение: «' + q.ru + '»</div>' +
    '<div class="g-build-slots" id="gbSlots"></div>' +
    '<div class="g-words" id="gbWords"></div>' +
    '<div class="msg" id="gbMsg"></div>' +
    '<button class="math-start-btn" id="gbCheck" onclick="checkGrammarBuild()">Проверить</button>' +
    '<button class="math-back-btn" onclick="resetGrammarBuild()">Сбросить</button>' +
    '<button class="math-start-btn" id="gbNext" style="display:none" onclick="nextGrammarBuild()">Дальше</button>' +
    '<button class="math-back-btn" onclick="showGrammarMenu()">← К разделам</button>';
  const slots = document.getElementById('gbSlots');
  q.words.forEach(() => {
    const s = document.createElement('div');
    s.className = 'g-build-slot';
    slots.appendChild(s);
  });
  const wordsBox = document.getElementById('gbWords');
  shuffled.forEach(w => {
    const b = document.createElement('button');
    b.className = 'g-word-btn';
    b.textContent = w;
    b.onclick = () => addGrammarWord(w, b);
    wordsBox.appendChild(b);
  });
}

function addGrammarWord(w, btn) {
  if (gbCurrent.length >= currentBuild.words.length) return;
  gbCurrent.push(w);
  btn.style.display = 'none';
  updateGrammarSlots();
}

function updateGrammarSlots() {
  const slots = document.querySelectorAll('#gbSlots .g-build-slot');
  slots.forEach((s, i) => {
    s.textContent = gbCurrent[i] || '';
  });
}

function resetGrammarBuild() {
  gbCurrent = [];
  document.querySelectorAll('#gbWords .g-word-btn').forEach(b => b.style.display = 'inline-block');
  updateGrammarSlots();
  const msg = document.getElementById('gbMsg');
  if (msg) msg.textContent = '';
}

function checkGrammarBuild() {
  const msg = document.getElementById('gbMsg');
  if (gbCurrent.length < currentBuild.words.length) {
    msg.className = 'msg bad';
    msg.textContent = 'Сначала собери все слова.';
    return;
  }
  const answer = gbCurrent.join(' ');
  if (answer === currentBuild.answer) {
    gbScore++;
    ding();
    speak(currentBuild.audio, null);
    msg.className = 'msg good';
    msg.textContent = '🎉 Правильно!';
    document.getElementById('gbCheck').style.display = 'none';
    document.getElementById('gbNext').style.display = 'block';
    if ([5, 7, 10].includes(gbScore)) confetti();
  } else {
    msg.className = 'msg bad';
    msg.textContent = 'Порядок слов неверный. Попробуй ещё!';
    setTimeout(resetGrammarBuild, 700);
  }
}

function nextGrammarBuild() {
  gbIdx++;
  loadGrammarBuild();
}

function startGrammarError() {
  document.getElementById('grammarMenu').style.display = 'none';
  const c = document.getElementById('grammarContent');
  c.style.display = 'block';
  geIdx = 0; geScore = 0; geLocked = false;
  loadGrammarError();
}

function loadGrammarError() {
  const c = document.getElementById('grammarContent');
  if (geIdx >= GRAMMAR.error.length) {
    c.innerHTML =
      '<div class="big-emoji">🏆</div>' +
      '<div class="math-result-title">Отлично! Тренировка пройдена!</div>' +
      '<div class="math-result-score">Правильно: ' + geScore + ' из ' + GRAMMAR.error.length + '</div>' +
      '<button class="math-start-btn" onclick="startGrammarError()">Ещё раз</button>' +
      '<button class="math-back-btn" onclick="showGrammarMenu()">← К разделам</button>';
    return;
  }
  const q = GRAMMAR.error[geIdx];
  currentError = q;
  geLocked = false;
  c.innerHTML =
    '<div class="math-header-info"><span>Задание ' + (geIdx + 1) + ' из ' + GRAMMAR.error.length + '</span><span class="math-score-badge">Правильно: ' + geScore + '</span></div>' +
    '<div class="hint-line">Выбери предложение, которое составлено правильно:</div>' +
    '<div id="geOptions"></div>' +
    '<div class="msg" id="geMsg"></div>' +
    '<div class="g-translation" id="geTrans"></div>' +
    '<button class="math-start-btn" id="geNext" style="display:none" onclick="nextGrammarError()">Дальше</button>' +
    '<button class="math-back-btn" onclick="showGrammarMenu()">← К разделам</button>';
  const opts = document.getElementById('geOptions');
  q.options.forEach(opt => {
    const b = document.createElement('button');
    b.className = 'g-option-btn';
    b.textContent = opt;
    b.onclick = () => checkGrammarError(opt, b);
    opts.appendChild(b);
  });
}

function checkGrammarError(opt, btn) {
  if (geLocked) return;
  geLocked = true;
  const q = currentError;
  const msg = document.getElementById('geMsg');
  if (opt === q.answer) {
    btn.classList.add('correct');
    geScore++;
    ding();
    speak(q.audio, null);
    msg.className = 'msg good';
    msg.textContent = '🎉 Правильно!';
    if ([5, 7, 10].includes(geScore)) confetti();
  } else {
    btn.classList.add('wrong');
    msg.className = 'msg bad';
    msg.textContent = 'Правильный вариант: ' + q.answer;
    document.querySelectorAll('#geOptions .g-option-btn').forEach(x => {
      if (x.textContent === q.answer) x.classList.add('correct');
    });
  }
  document.getElementById('geTrans').textContent = q.ru;
  document.getElementById('geNext').style.display = 'block';
}

function nextGrammarError() {
  geIdx++;
  loadGrammarError();
}
