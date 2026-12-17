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
    { en: 'cake', ru: 'торт', emoji: '🎂', phrase: 'The cake is sweet.', tr: 'Торт сладкий.' },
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
  colors: { title:
