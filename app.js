// ---------------------------------------------------------------------------
// His own word lists, and the new exercise types built on them
// ---------------------------------------------------------------------------
const EN_WORDS = [
  ['cap', 'cap', '🧢'], ['cat', 'cat', '🐱'], ['lion', 'lion', '🦁'], ['dog', 'dog', '🐶'],
  ['orange', 'orange', '🍊'], ['net', 'net', '🥅'], ['pen', 'pen', '🖊️'], ['sun', 'sun', '☀️'],
  ['toy', 'toy', '🧸'], ['tree', 'tree', '🌳'], ['apple', 'apple', '🍎'], ['arm', 'arm', '💪'],
  ['axe', 'axe', '🪓'], ['mom', 'mom', '👩'], ['ink', 'ink', '🖋️'], ['run', 'run', '🏃'],
  ['egg', 'egg', '🥚'], ['saw', 'saw', '🪚'], ['bus', 'bus', '🚌'], ['ball', 'ball', '⚽'],
  ['up', 'up', '⬆️']
].map(([id, word, emoji]) => ({ id, word, emoji, say: word }));

const AR_WORDS = [
  ['ab', 'أَب', 'أَب', '👨'], ['om', 'أُمّ', 'أُمّ', '👩'], ['hob', 'حُبّ', 'حُبّ', '❤️'],
  ['khass', 'خَسّ', 'خَسّ', '🥬'], ['sahab', 'سَحَب', 'سَحَب', '☁️'], ['lahm', 'لَحْم', 'لَحْم', '🍖'],
  ['jamal', 'جَمَل', 'جَمَل', '🐪'], ['taj', 'تَاج', 'تَاج', '👑'], ['kas', 'كَأْس', 'كَأْس', '🏆'],
  ['dobb', 'دُبّ', 'دُبّ', '🐻'], ['raml', 'رَمْل', 'رَمْل', '🏖️'], ['naml', 'نَمْل', 'نَمْل', '🐜'],
  ['qalam', 'قَلَم', 'قَلَم', '✏️'], ['yad', 'يَد', 'يَد', '✋'], ['bonn', 'بُنّ', 'بُنّ', '☕'],
  ['jesr', 'جِسْر', 'جِسْر', '🌉'], ['raff', 'رَفّ', 'رَفّ', '🗄️'], ['ward', 'وَرَد', 'وَرَد', '🌹']
].map(([id, display, say, emoji]) => ({ id, display, say, emoji }));

const TENS = [
  [10, 'عَشَرَة'], [20, 'عِشْرِين'], [30, 'تَلَاتِين'], [40, 'أَرْبَعِين'], [50, 'خَمْسِين'],
  [60, 'سِتِّين'], [70, 'سَبْعِين'], [80, 'تَمَانِين'], [90, 'تِسْعِين']
];

// Every card below is several exercises, not one screen: each round picks a
// different variant.
const QUIZZES = {
  letterDictationAr: { title: 'إملاء الحروف ✍️', make: () => quizLetter('ar') },
  letterDictationEn: { title: 'Letter dictation 🔤', make: () => quizLetter('en') },
  oddEven: { title: 'فردي وزوجي 🔢', make: quizOddEven },
  tens: { title: 'العشرات 🔟', make: quizTens },
  compare: { title: 'أكبر وأصغر ⚖️', make: quizCompare },
  order: { title: 'الترتيب التصاعدي ⬆️', make: quizOrder },
  enWords: { title: 'English words 📚', make: quizEnWord },
  arWords: { title: 'كلمات عربية 📚', make: quizArWord },
  arPositions: { title: 'مكان الحرف 📍', make: quizArPosition }
};

function isQuiz(category) {
  return Object.prototype.hasOwnProperty.call(QUIZZES, category);
}

function pickOne(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function othersThan(pool, exclude, count) {
  return shuffle(pool.filter((x) => !exclude.includes(x))).slice(0, count);
}

function arNum(n) {
  return toArabicDigits(n);
}

// --- letter dictation: hear one letter's sound, tap that letter ------------
function quizLetter(lang) {
  const arabic = lang === 'ar';
  const alphabet = arabic ? AR_LETTERS : EN_LETTERS;
  const target = pickOne(alphabet);
  const shown = arabic ? target + FATHA : target;
  const extras = othersThan(alphabet, [target], 5).map((ch) => (arabic ? ch + FATHA : ch));
  const bank = shuffle([shown, ...extras]);

  return {
    text: `اسمع الحرف واختار صح يا ${CHILD_NAME}`,
    answer: shown,
    itemKey: `${arabic ? 'letterDictationAr' : 'letterDictationEn'}:${target}`,
    itemLabel: shown,
    say: shown,
    speakSound: true,
    prompt: '<div class="quiz-big">🔊</div>',
    choices: bank.map((ch) => ({ id: ch, html: `<span class="letter-tile-text">${ch}</span>` }))
  };
}

// --- odd and even ---------------------------------------------------------
function quizOddEven() {
  const variant = Math.floor(Math.random() * 3);
  if (variant === 2) {
    const n = 1 + Math.floor(Math.random() * 9);
    const odd = n % 2 === 1;
    return {
      text: `الرقم ${arNum(n)} فردي ولا زوجي؟`,
      answer: odd ? 'odd' : 'even',
      itemKey: `oddEven:${n}`,
      itemLabel: `${arNum(n)} — فردي ولا زوجي`,
      say: `الرَّقْم ${arNum(n)} فَرْدِي وَلَا زَوْجِي؟`,
      prompt: `<div class="quiz-big">${arNum(n)}</div>`,
      choices: [
        { id: 'odd', html: '<span class="quiz-choice-text">فردي</span>' },
        { id: 'even', html: '<span class="quiz-choice-text">زوجي</span>' }
      ]
    };
  }

  const wantOdd = variant === 0;
  const odds = [1, 3, 5, 7, 9];
  const evens = [2, 4, 6, 8];
  const target = pickOne(wantOdd ? odds : evens);
  const fillers = othersThan(wantOdd ? evens : odds, [], 2);
  const nums = shuffle([target, ...fillers]);

  return {
    text: wantOdd ? `فين الرقم الفردي يا ${CHILD_NAME}؟` : `فين الرقم الزوجي يا ${CHILD_NAME}؟`,
    answer: String(target),
    itemKey: `oddEven:${wantOdd ? 'odd' : 'even'}`,
    itemLabel: wantOdd ? 'الأرقام الفردية' : 'الأرقام الزوجية',
    say: wantOdd ? `فِين الرَّقْم الفَرْدِي يَا ${CHILD_SAY}؟` : `فِين الرَّقْم الزَّوْجِي يَا ${CHILD_SAY}؟`,
    prompt: `<div class="quiz-big">${wantOdd ? 'فردي' : 'زوجي'}</div>`,
    choices: nums.map((n) => ({ id: String(n), html: `<span class="quiz-choice-text">${arNum(n)}</span>` }))
  };
}

// --- the tens -------------------------------------------------------------
function quizTens() {
  const variant = Math.floor(Math.random() * 3);
  const idx = 1 + Math.floor(Math.random() * (TENS.length - 1));
  const n = TENS[idx][0];
  const word = TENS[idx][1];

  if (variant === 0) {
    const distract = othersThan(TENS.map((t) => t[0]), [n], 2);
    return {
      text: `فين ${word}؟`,
      answer: String(n),
      itemKey: `tens:${n}`,
      itemLabel: `${arNum(n)} — ${word}`,
      say: `فِين ${word}؟`,
      prompt: '<div class="quiz-big">🔊</div>',
      choices: shuffle([n, ...distract]).map((v) => ({ id: String(v), html: `<span class="quiz-choice-text">${arNum(v)}</span>` }))
    };
  }

  if (variant === 1) {
    const tensCount = n / 10;
    const opts = othersThan([1, 2, 3, 4, 5, 6, 7, 8, 9], [tensCount], 2);
    return {
      text: `${arNum(n)} فيها كام عشرة؟`,
      answer: String(tensCount),
      itemKey: `tens:${n}`,
      itemLabel: `${arNum(n)} — كام عشرة`,
      say: `${arNum(n)} فِيهَا كَام عَشَرَة؟`,
      prompt: `<div class="quiz-big">${arNum(n)}</div>`,
      choices: shuffle([tensCount, ...opts]).map((v) => ({ id: String(v), html: `<span class="quiz-choice-text">${arNum(v)}</span>` }))
    };
  }

  const next = TENS[idx][0];
  const opts = othersThan(TENS.map((t) => t[0]), [next], 2);
  return {
    text: 'كمّل العد بالعشرات',
    answer: String(next),
    itemKey: `tens:${next}`,
    itemLabel: `${arNum(next)} — كمّل العد`,
    say: `${TENS[idx - 1][1]}، ${TENS[idx][1]}، كَمِّل العَدّ`,
    prompt: `<div class="quiz-big"><span>${arNum(TENS[idx - 1][0])}</span><span>${arNum(next)}</span><span class="quiz-missing">؟</span></div>`,
    choices: shuffle([next, ...opts]).map((v) => ({ id: String(v), html: `<span class="quiz-choice-text">${arNum(v)}</span>` }))
  };
}

// --- greater and smaller --------------------------------------------------
function quizCompare() {
  const wantBigger = Math.random() < 0.5;
  const nums = [];
  while (nums.length < 3) {
    const n = 1 + Math.floor(Math.random() * 20);
    if (!nums.includes(n)) nums.push(n);
  }
  const answer = wantBigger ? Math.max.apply(null, nums) : Math.min.apply(null, nums);
  return {
    text: wantBigger ? `فين الرقم الأكبر يا ${CHILD_NAME}؟` : `فين الرقم الأصغر يا ${CHILD_NAME}؟`,
    answer: String(answer),
    itemKey: `compare:${answer}`,
    itemLabel: `${arNum(answer)} — ${wantBigger ? 'الأكبر' : 'الأصغر'}`,
    say: wantBigger ? `فِين الرَّقْم الأَكْبَر يَا ${CHILD_SAY}؟` : `فِين الرَّقْم الأَصْغَر يَا ${CHILD_SAY}؟`,
    prompt: `<div class="quiz-big">${wantBigger ? 'الأكبر' : 'الأصغر'}</div>`,
    choices: shuffle(nums).map((n) => ({ id: String(n), html: `<span class="quiz-choice-text">${arNum(n)}</span>` }))
  };
}

// --- ascending order: tap the numbers from smallest to largest ------------
function quizOrder() {
  const nums = [];
  while (nums.length < 3) {
    const n = 1 + Math.floor(Math.random() * 15);
    if (!nums.includes(n)) nums.push(n);
  }
  const ascending = nums.slice().sort((a, b) => a - b);
  return {
    text: `دوس على الأرقام من الأصغر للأكبر يا ${CHILD_NAME}`,
    sequence: ascending.map(String),
    itemKey: `order:${ascending.join('-')}`,
    itemLabel: `ترتيب: ${ascending.map((v) => arNum(v)).join('، ')}`,
    say: 'دُوس عَلَى الأَرْقَام مِن الأَصْغَر لِلأَكْبَر',
    prompt: '<div class="quiz-big">١ ٢ ٣</div>',
    choices: shuffle(nums).map((n) => ({ id: String(n), html: `<span class="quiz-choice-text">${arNum(n)}</span>` }))
  };
}

// --- his English words ----------------------------------------------------
function quizEnWord() {
  const variant = Math.floor(Math.random() * 3);
  const target = pickOne(EN_WORDS);

  if (variant === 0) {
    const distract = othersThan(EN_WORDS, [target], 2);
    return {
      text: `اسمع الكلمة واختار صح يا ${CHILD_NAME}`,
      answer: target.id,
      say: target.say,
      prompt: `<div class="quiz-big">${target.emoji}</div>`,
      listen: target.say,
      itemKey: `enWords:${target.id}`,
      itemLabel: target.word,
      choices: shuffle([target, ...distract]).map((w) => ({ id: w.id, html: `<span class="joined-word" dir="ltr">${w.word}</span>` }))
    };
  }

  if (variant === 1) {
    const distract = othersThan(EN_WORDS, [target], 2);
    return {
      text: 'اختار الصورة الصح',
      answer: target.id,
      say: target.say,
      prompt: `<div class="quiz-big joined-word" dir="ltr">${target.word}</div>`,
      itemKey: `enWords:${target.id}`,
      itemLabel: target.word,
      choices: shuffle([target, ...distract]).map((w) => ({ id: w.id, html: `<span class="quiz-choice-emoji">${w.emoji}</span>` }))
    };
  }

  const first = target.word[0];
  const opts = othersThan(EN_LETTERS, [first], 2);
  return {
    text: `الكلمة ${target.word} تبدأ بأنهي حرف؟`,
    answer: first,
    itemKey: `enWords:${target.id}`,
    itemLabel: target.word,
    say: target.say,
    prompt: `<div class="quiz-big"><span class="quiz-choice-emoji">${target.emoji}</span></div>`,
    choices: shuffle([first, ...opts]).map((ch) => ({ id: ch, html: `<span class="letter-tile-text">${ch}</span>` }))
  };
}

// --- his Arabic words -----------------------------------------------------
function quizArWord() {
  const variant = Math.floor(Math.random() * 3);
  const target = pickOne(AR_WORDS);

  if (variant === 0) {
    const distract = othersThan(AR_WORDS, [target], 2);
    return {
      text: `اسمع الكلمة واختار صح يا ${CHILD_NAME}`,
      answer: target.id,
      say: target.say,
      prompt: `<div class="quiz-big">${target.emoji}</div>`,
      listen: target.say,
      itemKey: `arWords:${target.id}`,
      itemLabel: target.display,
      choices: shuffle([target, ...distract]).map((w) => ({ id: w.id, html: `<span class="joined-word">${w.display}</span>` }))
    };
  }

  if (variant === 1) {
    const distract = othersThan(AR_WORDS, [target], 2);
    return {
      text: 'اختار الصورة الصح',
      answer: target.id,
      say: target.say,
      prompt: `<div class="quiz-big joined-word">${target.display}</div>`,
      itemKey: `arWords:${target.id}`,
      itemLabel: target.display,
      choices: shuffle([target, ...distract]).map((w) => ({ id: w.id, html: `<span class="quiz-choice-emoji">${w.emoji}</span>` }))
    };
  }

  const bare = target.display.replace(/[\u064B-\u0652]/g, '');
  const first = bare[0];
  const opts = othersThan(AR_LETTERS, [first], 2);
  return {
    text: `الكلمة ${target.display} تبدأ بأنهي حرف؟`,
    answer: first + FATHA,
    itemKey: `arWords:${target.id}`,
    itemLabel: target.display,
    say: target.say,
    prompt: `<div class="quiz-big"><span class="quiz-choice-emoji">${target.emoji}</span></div>`,
    choices: shuffle([first, ...opts]).map((ch) => ({ id: ch + FATHA, html: `<span class="letter-tile-text">${ch + FATHA}</span>` }))
  };
}

// --- where the letter sits in the word: first, middle or last -------------
function quizArPosition() {
  const pool = AR_WORDS.map((w) => w.display).concat(DATA.arabicWords.items.map((w) => w.display))
    .map((w) => ({ display: w, bare: w.replace(/[\u064B-\u0652]/g, '') }))
    .filter((w) => w.bare.length >= 3);
  const word = pickOne(pool);
  const idx = Math.floor(Math.random() * word.bare.length);
  const letter = word.bare[idx];
  const position = idx === 0 ? 'first' : (idx === word.bare.length - 1 ? 'last' : 'middle');
  const POS_AR = { first: 'أَوَّل', middle: 'وَسَط', last: 'آخِر' };
  // speak the letter's name (لَام), never the bare glyph, or the voice reads it wrong
  const nameItem = DATA.letters.items.find((i) => i.display === letter);
  const letterSay = nameItem ? nameItem.name : letter;

  if (Math.random() < 0.5) {
    return {
      text: `حرف ${letter} في كلمة ${word.display}: فين؟`,
      answer: position,
      itemKey: `arPositions:${position}`,
      itemLabel: `مكان الحرف — ${POS_AR[position]}`,
      say: `حَرْف ${letterSay} فِي كَلِمَة ${word.display}، فِين؟`,
      prompt: `<div class="quiz-big joined-word">${word.display}</div>`,
      choices: shuffle(['first', 'middle', 'last']).map((k) => ({ id: k, html: `<span class="quiz-choice-text">${POS_AR[k]}</span>` }))
    };
  }

  const others = shuffle(pool.filter((w) => w.bare !== word.bare)).slice(0, 2);
  const clash = others.some((w) => {
    const at = w.bare.indexOf(letter);
    if (at < 0) return false;
    return position === 'first' ? at === 0 : (position === 'last' ? at === w.bare.length - 1 : at > 0 && at < w.bare.length - 1);
  });
  if (clash) return quizArPosition();

  return {
    text: `فين الكلمة اللي فيها حرف ${letter} في ${POS_AR[position]} الكلمة؟`,
    answer: word.display,
    itemKey: `arPositions:${position}`,
    itemLabel: `مكان الحرف — ${POS_AR[position]}`,
    say: `فِين الكَلِمَة اللِّي فِيهَا حَرْف ${letterSay} فِي ${POS_AR[position]} الكَلِمَة؟`,
    prompt: `<div class="quiz-big joined-word">${letter}</div>`,
    choices: shuffle([word].concat(others)).map((w) => ({ id: w.display, html: `<span class="joined-word">${w.display}</span>` }))
  };
}

// The active player's name, used in every question and every praise. Switching
// player in the settings changes it.
let CHILD_NAME = 'حمزة';
let CHILD_SAY = 'حَمْزَة';

function setChildName(name) {
  const clean = String(name == null ? '' : name).trim();
  CHILD_NAME = clean || 'حمزة';
  CHILD_SAY = CHILD_NAME === 'حمزة' ? 'حَمْزَة' : CHILD_NAME;
  PRAISES = buildPraises();
}

const DATA = {
  colors: {
    title: 'الألوان 🎨',
    items: [
      { id: 'red', name: 'الأحمر', speak: 'اللون الأحمر', hex: '#ef4444' },
      { id: 'blue', name: 'الأزرق', speak: 'اللون الأزرق', hex: '#3b82f6' },
      { id: 'yellow', name: 'الأصفر', speak: 'اللون الأصفر', hex: '#facc15' },
      { id: 'green', name: 'الأخضر', speak: 'اللون الأخضر', hex: '#22c55e' },
      { id: 'orange', name: 'البرتقالي', speak: 'اللون البرتقالي', hex: '#f97316' },
      { id: 'purple', name: 'البنفسجي', speak: 'اللون البنفسجي', hex: '#a855f7' },
      { id: 'pink', name: 'الوردي', speak: 'اللون الوردي', hex: '#ec4899' },
      { id: 'brown', name: 'البني', speak: 'اللون البني', hex: '#92400e' }
    ]
  },
  animals: {
    title: 'الحيوانات 🦁',
    items: [
      { id: 'lion', name: 'الأسد', emoji: '🦁' },
      { id: 'elephant', name: 'الفيل', emoji: '🐘' },
      { id: 'cat', name: 'القطة', emoji: '🐱' },
      { id: 'dog', name: 'الكلب', emoji: '🐶' },
      { id: 'rabbit', name: 'الأرنب', emoji: '🐰' },
      { id: 'giraffe', name: 'الزرافة', emoji: '🦒' },
      { id: 'duck', name: 'البطة', emoji: '🦆' },
      { id: 'cow', name: 'البقرة', emoji: '🐮' },
      { id: 'monkey', name: 'القرد', emoji: '🐵' },
      { id: 'fish', name: 'السمكة', emoji: '🐟' },
      { id: 'butterfly', name: 'الفراشة', emoji: '🦋' },
      { id: 'turtle', name: 'السلحفاة', emoji: '🐢' }
    ]
  },
  numbers: {
    title: 'الأرقام 🔢',
    items: [
      { id: '1', display: '١', name: 'رقم واحد', count: 1, icon: '🍎' },
      { id: '2', display: '٢', name: 'رقم اتنين', count: 2, icon: '⭐' },
      { id: '3', display: '٣', name: 'رقم تلاتة', count: 3, icon: '🍓' },
      { id: '4', display: '٤', name: 'رقم أربعة', count: 4, icon: '🎈' },
      { id: '5', display: '٥', name: 'رقم خمسة', count: 5, icon: '🌟' },
      { id: '6', display: '٦', name: 'رقم ستة', count: 6, icon: '🍊' },
      { id: '7', display: '٧', name: 'رقم سبعة', count: 7, icon: '🦋' },
      { id: '8', display: '٨', name: 'رقم تمانية', count: 8, icon: '🍇' },
      { id: '9', display: '٩', name: 'رقم تسعة', count: 9, icon: '⚽' },
      { id: '10', display: '١٠', name: 'رقم عشرة', count: 10, icon: '🌸' }
    ]
  },
  letters: {
    title: 'الحروف 🔤',
    items: [
      { id: 'alef', display: 'أ', name: 'ألف', word: 'أسد', emoji: '🦁', say: 'حَرْف أَلِف، أَسَد' },
      { id: 'baa', display: 'ب', name: 'باء', word: 'بطة', emoji: '🦆', say: 'حَرْف بَاء، بَطَّة' },
      { id: 'taa', display: 'ت', name: 'تاء', word: 'تفاحة', emoji: '🍎', say: 'حَرْف تَاء، تُفَّاحَة' },
      { id: 'thaa', display: 'ث', name: 'ثاء', word: 'ثعلب', emoji: '🦊', say: 'حَرْف ثَاء، ثَعْلَب' },
      { id: 'jeem', display: 'ج', name: 'جيم', word: 'جمل', emoji: '🐪', say: 'حَرْف جِيم، جَمَل' },
      { id: 'haa', display: 'ح', name: 'حاء', word: 'حصان', emoji: '🐴', say: 'حَرْف حَاء، حِصَان' },
      { id: 'khaa', display: 'خ', name: 'خاء', word: 'خروف', emoji: '🐑', say: 'حَرْف خَاء، خَرُوف' },
      { id: 'dal', display: 'د', name: 'دال', word: 'دب', emoji: '🐻', say: 'حَرْف دَال، دُبّ' },
      { id: 'thal', display: 'ذ', name: 'ذال', word: 'ذئب', emoji: '🐺', say: 'حَرْف ذَال، ذِئْب' },
      { id: 'raa', display: 'ر', name: 'راء', word: 'روبوت', emoji: '🤖', say: 'حَرْف رَاء، رُوبُوت' },
      { id: 'zay', display: 'ز', name: 'زاي', word: 'زرافة', emoji: '🦒', say: 'حَرْف زَاي، زَرَافَة' },
      { id: 'seen', display: 'س', name: 'سين', word: 'سمكة', emoji: '🐟', say: 'حَرْف سِين، سَمَكَة' },
      { id: 'sheen', display: 'ش', name: 'شين', word: 'شمس', emoji: '☀️', say: 'حَرْف شِين، شَمْس' },
      { id: 'sad', display: 'ص', name: 'صاد', word: 'صاروخ', emoji: '🚀', say: 'حَرْف صَاد، صَارُوخ' },
      { id: 'dad', display: 'ض', name: 'ضاد', word: 'ضفدع', emoji: '🐸', say: 'حَرْف ضَاد، ضِفْدَع' },
      { id: 'taa2', display: 'ط', name: 'طاء', word: 'طيارة', emoji: '✈️', say: 'حَرْف طَاء، طَيَّارَة' },
      { id: 'zaa2', display: 'ظ', name: 'ظاء', word: 'ظرف', emoji: '✉️', say: 'حَرْف ظَاء، ظَرْف' },
      { id: 'ain', display: 'ع', name: 'عين', word: 'عنب', emoji: '🍇', say: 'حَرْف عَيْن، عِنَب' },
      { id: 'ghain', display: 'غ', name: 'غين', word: 'غزال', emoji: '🦌', say: 'حَرْف غَيْن، غَزَال' },
      { id: 'faa', display: 'ف', name: 'فاء', word: 'فيل', emoji: '🐘', say: 'حَرْف فَاء، فِيل' },
      { id: 'qaf', display: 'ق', name: 'قاف', word: 'قطة', emoji: '🐱', say: 'حَرْف قَاف، قِطَّة' },
      { id: 'kaf', display: 'ك', name: 'كاف', word: 'كلب', emoji: '🐶', say: 'حَرْف كَاف، كَلْب' },
      { id: 'lam', display: 'ل', name: 'لام', word: 'ليمون', emoji: '🍋', say: 'حَرْف لَام، لَيْمُون' },
      { id: 'meem', display: 'م', name: 'ميم', word: 'موز', emoji: '🍌', say: 'حَرْف مِيم، مَوْز' },
      { id: 'noon', display: 'ن', name: 'نون', word: 'نحلة', emoji: '🐝', say: 'حَرْف نُون، نَحْلَة' },
      { id: 'haa2', display: 'ه', name: 'هاء', word: 'هدية', emoji: '🎁', say: 'حَرْف هَاء، هَدِيَّة' },
      { id: 'waw', display: 'و', name: 'واو', word: 'وردة', emoji: '🌹', say: 'حَرْف وَاو، وَرْدَة' },
      { id: 'yaa', display: 'ي', name: 'ياء', word: 'يد', emoji: '✋', say: 'حَرْف يَاء، يَد' }
    ]
  },
  phonics: {
    title: 'Phonics 🔤',
    items: [
      { id: 'cat', word: 'cat', family: '-at', emoji: '🐱' },
      { id: 'bat', word: 'bat', family: '-at', emoji: '🦇' },
      { id: 'hat', word: 'hat', family: '-at', emoji: '🎩' },
      { id: 'rat', word: 'rat', family: '-at', emoji: '🐀' },
      { id: 'sit', word: 'sit', family: '-it', emoji: '🪑' },
      { id: 'hit', word: 'hit', family: '-it', emoji: '👊' },
      { id: 'kit', word: 'kit', family: '-it', emoji: '🧰' },
      { id: 'pit', word: 'pit', family: '-it', emoji: '🕳️' },
      { id: 'dog', word: 'dog', family: '-og', emoji: '🐶' },
      { id: 'log', word: 'log', family: '-og', emoji: '🪵' },
      { id: 'fog', word: 'fog', family: '-og', emoji: '🌫️' },
      { id: 'hog', word: 'hog', family: '-og', emoji: '🐷' },
      { id: 'van', word: 'van', family: '-an', emoji: '🚐' },
      { id: 'pan', word: 'pan', family: '-an', emoji: '🍳' },
      { id: 'man', word: 'man', family: '-an', emoji: '👨' },
      { id: 'sun', word: 'sun', family: '-un', emoji: '☀️' },
      { id: 'run', word: 'run', family: '-un', emoji: '🏃' },
      { id: 'bun', word: 'bun', family: '-un', emoji: '🥯' },
      { id: 'fun', word: 'fun', family: '-un', emoji: '🎉' },
      { id: 'hen', word: 'hen', family: '-en', emoji: '🐔' },
      { id: 'pen', word: 'pen', family: '-en', emoji: '🖊️' },
      { id: 'ten', word: 'ten', family: '-en', emoji: '🔟' },
      { id: 'pig', word: 'pig', family: '-ig', emoji: '🐖' },
      { id: 'wig', word: 'wig', family: '-ig', emoji: '💇' },
      { id: 'dig', word: 'dig', family: '-ig', emoji: '⛏️' },
      { id: 'pot', word: 'pot', family: '-ot', emoji: '🍲' },
      { id: 'hot', word: 'hot', family: '-ot', emoji: '🔥' },
      { id: 'dot', word: 'dot', family: '-ot', emoji: '⚫' },
      { id: 'cap', word: 'cap', family: '-ap', emoji: '🧢' },
      { id: 'map', word: 'map', family: '-ap', emoji: '🗺️' },
      { id: 'tap', word: 'tap', family: '-ap', emoji: '🚰' },
      { id: 'bug', word: 'bug', family: '-ug', emoji: '🐛' },
      { id: 'mug', word: 'mug', family: '-ug', emoji: '☕' },
      { id: 'hug', word: 'hug', family: '-ug', emoji: '🤗' },
      { id: 'jet', word: 'jet', family: '-et', emoji: '🛩️' },
      { id: 'net', word: 'net', family: '-et', emoji: '🥅' },
      { id: 'pet', word: 'pet', family: '-et', emoji: '🐕' },
      { id: 'wet', word: 'wet', family: '-et', emoji: '💧' },
      { id: 'zip', word: 'zip', family: '-ip', emoji: '🤐' },
      { id: 'lip', word: 'lip', family: '-ip', emoji: '👄' },
      { id: 'hip', word: 'hip', family: '-ip', emoji: '🕺' },
      { id: 'gum', word: 'gum', family: '-um', emoji: '🍬' },
      { id: 'hum', word: 'hum', family: '-um', emoji: '🎵' },
      { id: 'sum', word: 'sum', family: '-um', emoji: '➕' }
    ]
  },
  arabicWords: {
    title: 'كلمات عربية ✏️',
    items: [
      { id: 'جمل', display: 'جَمَل', letters: ['جَ', 'مَ', 'لَ'], emoji: '🐪' },
      { id: 'سمك', display: 'سَمَك', letters: ['سَ', 'مَ', 'كَ'], emoji: '🐟' },
      { id: 'قمر', display: 'قَمَر', letters: ['قَ', 'مَ', 'رَ'], emoji: '🌙' },
      { id: 'عسل', display: 'عَسَل', letters: ['عَ', 'سَ', 'لَ'], emoji: '🍯' },
      { id: 'حجر', display: 'حَجَر', letters: ['حَ', 'جَ', 'رَ'], emoji: '🪨' },
      { id: 'نهر', display: 'نَهَر', letters: ['نَ', 'هَ', 'رَ'], emoji: '🏞️' },
      { id: 'ورق', display: 'وَرَق', letters: ['وَ', 'رَ', 'قَ'], emoji: '📄' },
      { id: 'زهر', display: 'زَهَر', letters: ['زَ', 'هَ', 'رَ'], emoji: '🌸' },
      { id: 'بقر', display: 'بَقَر', letters: ['بَ', 'قَ', 'رَ'], emoji: '🐄' },
      { id: 'جبل', display: 'جَبَل', letters: ['جَ', 'بَ', 'لَ'], emoji: '⛰️' },
      { id: 'لبن', display: 'لَبَن', letters: ['لَ', 'بَ', 'نَ'], emoji: '🥛' },
      { id: 'شجر', display: 'شَجَر', letters: ['شَ', 'جَ', 'رَ'], emoji: '🌳' },
      { id: 'طبق', display: 'طَبَق', letters: ['طَ', 'بَ', 'قَ'], emoji: '🍽️' },
      { id: 'مطر', display: 'مَطَر', letters: ['مَ', 'طَ', 'رَ'], emoji: '🌧️' },
      { id: 'أسد', display: 'أَسَد', letters: ['أَ', 'سَ', 'دَ'], emoji: '🦁' },
      { id: 'رقم', display: 'رَقَم', letters: ['رَ', 'قَ', 'مَ'], emoji: '🔢' },
      { id: 'قلم', display: 'قَلَم', letters: ['قَ', 'لَ', 'مَ'], emoji: '✏️' },
      { id: 'بلد', display: 'بَلَد', letters: ['بَ', 'لَ', 'دَ'], emoji: '🏙️' },
      { id: 'وطن', display: 'وَطَن', letters: ['وَ', 'طَ', 'نَ'], emoji: '🏳️' },
      { id: 'حمل', display: 'حَمَل', letters: ['حَ', 'مَ', 'لَ'], emoji: '🐑' },
      { id: 'جرس', display: 'جَرَس', letters: ['جَ', 'رَ', 'سَ'], emoji: '🔔' },
      { id: 'شعر', display: 'شَعَر', letters: ['شَ', 'عَ', 'رَ'], emoji: '💇' }
    ]
  }
};

DATA.spellingEn = { title: 'Spelling 🔡', items: DATA.phonics.items };
DATA.spellingAr = { title: 'إملاء ✍️', items: DATA.arabicWords.items };

function buildPraises() {
  return [
    { text: `برافو يا ${CHILD_NAME}! ⭐`, say: `بْرَافُو يَا ${CHILD_SAY}` },
    { text: 'شاطر يا بطل! 🎉', say: 'شَاطِر يَا بَطَل' },
    { text: `ممتاز يا ${CHILD_NAME}! 🌟`, say: `مُمْتَاز يَا ${CHILD_SAY}` },
    { text: 'هايل يا حبيبي! 👏', say: 'هَايِل يَا حَبِيبِي' }
  ];
}

let PRAISES = buildPraises();

let stars = GameProgress.stars();
let soundEnabled = true;
let currentCategory = null;
let currentTarget = null;
let lastTargetId = null;
let lastQuizKey = null;
let roundNumber = 0;
let advanceToken = 0;
let orderState = { picked: [], answer: null, category: null };
let locked = false;
let audioCtx = null;
let deferredInstallPrompt = null;

const homeScreen = document.getElementById('homeScreen');
const gameScreen = document.getElementById('gameScreen');
const homeBtn = document.getElementById('homeBtn');
const soundBtn = document.getElementById('soundBtn');
const soundIcon = document.getElementById('soundIcon');
const starsCountEl = document.getElementById('starsCount');
const categoryBadgeEl = document.getElementById('categoryBadge');
const roundProgressEl = document.getElementById('roundProgress');
const questionTextEl = document.getElementById('questionText');
const speakBtn = document.getElementById('speakBtn');
const feedbackBannerEl = document.getElementById('feedbackBanner');
const choicesGridEl = document.getElementById('choicesGrid');
const confettiLayerEl = document.getElementById('confettiLayer');
const installBtn = document.getElementById('installBtn');
const blendStripEl = document.getElementById('blendStrip');
const settingsBtn = document.getElementById('settingsBtn');
const welcomeTitleEl = document.getElementById('welcomeTitle');
const settingsScreen = document.getElementById('settingsScreen');
const progressScreen = document.getElementById('progressScreen');
const playerListEl = document.getElementById('playerList');
const addPlayerForm = document.getElementById('addPlayerForm');
const newPlayerNameEl = document.getElementById('newPlayerName');
const addPlayerErrorEl = document.getElementById('addPlayerError');
const openProgressBtn = document.getElementById('openProgressBtn');
const progressNameInlineEl = document.getElementById('progressNameInline');
const progressTitleEl = document.getElementById('progressTitle');
const progressSummaryEl = document.getElementById('progressSummary');
const progressListEl = document.getElementById('progressList');

function toArabicDigits(num) {
  return String(num).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);
}

function updateStarsUI() {
  starsCountEl.textContent = toArabicDigits(stars);
  localStorage.setItem('hamza_stars', String(stars));
}

function getAudioContext() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freqs, duration = 0.14) {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  let start = ctx.currentTime;
  freqs.forEach((freq) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.18, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration);
    start += duration * 0.78;
  });
}

function playSuccessSound() {
  playTone([523.25, 659.25, 783.99, 1046.5], 0.13);
}

function playTryAgainSound() {
  playTone([330, 293.66], 0.14);
}

function speakArabic(text, onDone, cancelPrevious = true) {
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    if (typeof onDone === 'function') onDone();
  };

  if (!soundEnabled || !('speechSynthesis' in window)) {
    finish();
    return;
  }

  whenVoicesReady(() => {
    try {
      if (cancelPrevious) window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      const voice = arabicVoice();
      utter.lang = (voice && voice.lang) || 'ar-EG';
      utter.rate = 0.88;
      utter.pitch = 1.05;
      utter.addEventListener('end', finish);
      utter.addEventListener('error', finish);
      if (voice) utter.voice = voice;
      window.speechSynthesis.speak(utter);
    } catch {
      // fallback للمؤثرات الصوتية فقط
      finish();
    }
  });
}

// ---------------------------------------------------------------------------
// Voices. The phone offers several English voices and several Arabic ones, and
// they are not equally good: the first one in the list is often the robotic
// system voice. These are the natural ones, best first.
// ---------------------------------------------------------------------------
const EN_VOICE_PREFERENCE = [
  'Google US English', 'Google UK English Female', 'Samantha', 'Karen', 'Daniel',
  'Microsoft Aria', 'Microsoft Zira', 'Microsoft Jenny', 'Microsoft Guy',
  'Microsoft Sonia', 'Google UK English Male', 'Alex', 'Moira'
];
const AR_VOICE_PREFERENCE = [
  'Google العربية', 'Maged', 'Tarik', 'Laila', 'Microsoft Hoda', 'Microsoft Naayf',
  'Majed', 'Arabic'
];

let voicesReady = false;
let voiceWaiters = [];

function voicesList() {
  if (!('speechSynthesis' in window)) return [];
  try {
    return window.speechSynthesis.getVoices() || [];
  } catch {
    return [];
  }
}

// The list arrives asynchronously on most phones, so the very first tap has to
// wait for it instead of speaking with whatever the system default is.
function whenVoicesReady(cb) {
  if (voicesReady || voicesList().length > 0) {
    voicesReady = true;
    cb();
    return;
  }
  voiceWaiters.push(cb);
  if (voiceWaiters.length > 1) return;

  const release = () => {
    if (voicesReady) return;
    voicesReady = true;
    const waiting = voiceWaiters.slice();
    voiceWaiters = [];
    waiting.forEach((fn) => fn());
  };

  try {
    window.speechSynthesis.addEventListener('voiceschanged', release);
  } catch {
    // older engines only have onvoiceschanged
    window.speechSynthesis.onvoiceschanged = release;
  }
  // do not make the child wait long if the engine never announces its voices
  setTimeout(release, 900);
}

function pickVoice(prefix, preference) {
  const voices = voicesList();
  const ofLanguage = voices.filter((v) => v && v.lang && v.lang.toLowerCase().indexOf(prefix) === 0);
  if (ofLanguage.length === 0) return null;

  for (let i = 0; i < preference.length; i++) {
    const wanted = preference[i].toLowerCase();
    const hit = ofLanguage.find((v) => v.name && v.name.toLowerCase().indexOf(wanted) !== -1);
    if (hit) return hit;
  }
  // nothing from the list: prefer a local natural voice over a network one only
  // if it is the only English/Arabic option we have
  return ofLanguage[0];
}

function englishVoice() {
  return pickVoice('en', EN_VOICE_PREFERENCE);
}

function arabicVoice() {
  return pickVoice('ar', AR_VOICE_PREFERENCE);
}

// English speech for the phonics game (the Arabic voice would read "cat" as "كات").
function speakEnglish(text, rate = 0.8, cancelPrevious = true) {
  if (!soundEnabled || !('speechSynthesis' in window)) return;
  whenVoicesReady(() => {
    try {
      if (cancelPrevious) window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      const voice = englishVoice();
      utter.lang = (voice && voice.lang) || 'en-US';
      utter.rate = rate;
      utter.pitch = 1;
      if (voice) utter.voice = voice;
      window.speechSynthesis.speak(utter);
    } catch {
      // الصوت مش متاح
    }
  });
}

// A single letter read as its sound, not its name (t as "tuh", not "tee").
// How each letter sound is spelled for the voice. Consonants carry a short
// vowel the way a teacher says them ("fuh", "muh"), because a bare "ff" or "mm"
// gets read as a letter name or swallowed by the speech engine.
const PHONEMES = {
  a: 'ah', b: 'buh', c: 'kuh', d: 'duh', e: 'eh', f: 'fuh', g: 'guh', h: 'huh',
  i: 'ih', j: 'juh', k: 'kuh', l: 'luh', m: 'muh', n: 'nuh', o: 'oh', p: 'puh',
  q: 'kwuh', r: 'ruh', s: 'sss', t: 'tuh', u: 'uh', v: 'vuh', w: 'wuh', x: 'ks',
  y: 'yuh', z: 'zuh'
};

const EN_LETTERS = 'abcdefghijklmnopqrstuvwxyz'.split('');
const AR_LETTERS = ['أ','ب','ت','ث','ج','ح','خ','د','ذ','ر','ز','س','ش','ص','ض','ط','ظ','ع','غ','ف','ق','ك','ل','م','ن','ه','و','ي'];
const FATHA = '\u064E';

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function isWordGame(category) {
  return category === 'phonics' || category === 'arabicWords';
}

// The spelling games use the same words the other way round: the voice says the
// sounds and the child taps the letters back.
function isSpelling(category) {
  return category === 'spellingEn' || category === 'spellingAr';
}

// English games must never be read by the Arabic voice, and the other way
// round: that is what made the English words sound wrong.
function isEnglishCategory(category) {
  return category === 'phonics' || category === 'spellingEn' || category === 'enWords' || category === 'letterDictationEn';
}

function speakForCategory(text, category, onDone) {
  if (isEnglishCategory(category)) speakEnglish(text, 0.85, true);
  else speakArabic(text, onDone, true);
}

function isArabicCategory(category) {
  return category === 'arabicWords' || category === 'spellingAr';
}

function wordParts(item, category) {
  return isArabicCategory(category) ? item.letters : item.word.split('');
}

function wordText(item, category) {
  return isArabicCategory(category) ? item.display : item.word;
}

function buildQuestionText(category, item) {
  if (category === 'colors') return `فين ${item.speak} يا ${CHILD_NAME}؟`;
  if (category === 'animals') return `فين ${item.name} يا ${CHILD_NAME}؟`;
  if (category === 'numbers') return `فين ${item.name} يا ${CHILD_NAME}؟`;
  if (category === 'letters') return `فين حرف ${item.name}، ${item.word} يا ${CHILD_NAME}؟`;
  if (category === 'phonics') return `اسمع الكلمة واختار الكلمة الصح يا ${CHILD_NAME}`;
  if (category === 'arabicWords') return `اسمع الكلمة واختار الكلمة الصح يا ${CHILD_NAME}`;
  if (isSpelling(category)) return `اسمع الحروف واكتب الكلمة يا ${CHILD_NAME}`;
  return `اختار الصح يا ${CHILD_NAME}!`;
}

// What the voice actually reads. Arabic TTS mispronounces a bare letter glyph
// (it reads ج as "ج" instead of "جيم"), so the letter games carry a spelled-out,
// vowelled `say` line and the speech never uses the displayed text.
function buildSpeechText(category, item) {
  const what = item.say || (category === 'colors' ? item.speak : item.name);
  return `فِين ${what} يَا ${CHILD_SAY}؟`;
}

function launchConfetti() {
  const icons = ['⭐', '🌟', '🎉', '🎈', '✨'];
  confettiLayerEl.innerHTML = '';
  for (let i = 0; i < 18; i++) {
    const span = document.createElement('span');
    span.className = 'confetti-piece';
    span.textContent = icons[i % icons.length];
    span.style.left = `${Math.random() * 94 + 3}%`;
    span.style.animationDelay = `${Math.random() * 0.28}s`;
    confettiLayerEl.appendChild(span);
  }
  setTimeout(() => {
    confettiLayerEl.innerHTML = '';
  }, 1600);
}

function renderChoiceContent(category, item) {
  if (category === 'colors') {
    return `<span class="color-swatch" style="background:${item.hex}"></span>`;
  }
  if (category === 'animals') {
    return `<span class="choice-emoji" aria-hidden="true">${item.emoji}</span>`;
  }
  if (category === 'numbers') {
    return `
      <span class="choice-big-text">${item.display}</span>
      <span class="choice-dots" aria-hidden="true">${item.icon.repeat(item.count)}</span>
    `;
  }
  if (category === 'letters') {
    return `
      <span class="choice-big-text">${item.display}</span>
      <span class="choice-label">${item.emoji} ${item.word}</span>
    `;
  }
  if (isWordGame(category)) {
    if (category === 'arabicWords') {
      // The whole word as one string so it joins: an Arabic word cut into one
      // span per letter shows isolated letters and reads "ش ع ر".
      return `<span class="choice-joined" dir="rtl">${wordText(item, category)}</span>`
        + '<span class="choice-arrow" dir="rtl" aria-hidden="true">⟵</span>';
    }
    const letters = item.word.split('')
      .map((ch) => `<span class="blend-letter"><span class="blend-glyph">${ch}</span><span class="blend-dot"></span></span>`)
      .join('');
    return `<span class="choice-strip" dir="ltr">${letters}</span>`
      + '<span class="choice-arrow" dir="ltr" aria-hidden="true">⟶</span>';
  }
  return '';
}

// A quiz round: one question, a prompt and choice cards. Each card is a
// different exercise on its category, picked at random every round.
// The item a round is about, in the shape the progress record stores: a stable
// key, a label for the progress screen, and the game it belongs to.
function quizProgressItem(quizRound, category, answerId) {
  const id = answerId == null ? quizRound.answer : answerId;
  return {
    id,
    key: quizRound.itemKey || `${category}:${id}`,
    label: quizRound.itemLabel || String(id),
    category
  };
}

// How an item is named on the progress screen.
function itemLabelFor(category, item) {
  if (category === 'letters') return `${item.display} (${item.name})`;
  if (category === 'numbers') return item.display;
  if (category === 'colors' || category === 'animals') return item.name;
  if (category === 'phonics' || category === 'spellingEn') return item.word;
  if (category === 'arabicWords' || category === 'spellingAr') return item.display;
  return item.name || item.word || item.display || item.id;
}

function runQuizRound(category) {
  const quiz = QUIZZES[category];
  // Spaced repetition: when he has been getting something in this card wrong,
  // keep drawing rounds until that same item comes up again. A draw is cheap,
  // and after MAX_DRAWS we simply take whatever came up.
  const due = GameProgress.dueKey(category, lastQuizKey);
  const MAX_DRAWS = 80;
  let q = quiz.make();
  for (let draw = 0; due && draw < MAX_DRAWS && q.itemKey !== due; draw++) {
    q = quiz.make();
  }
  lastQuizKey = q.itemKey || null;

  categoryBadgeEl.textContent = quiz.title;
  roundProgressEl.textContent = `سؤال ${toArabicDigits(roundNumber)}`;
  questionTextEl.textContent = q.text;
  speakBtn.classList.remove('hidden');
  choicesGridEl.classList.remove('word-game', 'letter-bank');
  blendStripEl.classList.remove('hidden');
  blendStripEl.innerHTML = q.prompt + (q.listen
    ? '<button type="button" class="listen-btn" id="quizListen"><span aria-hidden="true">🔊</span> اسمع تاني</button>'
    : '');

  const listenBtn = document.getElementById('quizListen');
  if (listenBtn) {
    listenBtn.addEventListener('click', () => {
      if (q.speakSound) speakQuizSound(q.say, category);
      else speakForCategory(q.say, category);
    });
  }

  choicesGridEl.innerHTML = '';
  choicesGridEl.classList.toggle('letter-bank', q.choices.every((c) => /letter-tile-text/.test(c.html)));

  if (q.sequence) {
    orderState = { picked: [], answer: q.sequence, category, progress: quizProgressItem(q, category, q.sequence[q.sequence.length - 1]) };
    const slots = document.createElement('div');
    slots.className = 'spell-slots';
    slots.id = 'orderSlots';
    slots.setAttribute('dir', 'rtl');
    q.sequence.forEach(() => {
      const slot = document.createElement('span');
      slot.className = 'spell-slot';
      slots.appendChild(slot);
    });
    blendStripEl.appendChild(slots);
  }

  q.choices.forEach((choice) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'choice-card';
    btn.setAttribute('aria-label', String(choice.id));
    btn.innerHTML = choice.html;
    btn.addEventListener('click', () => {
      if (q.sequence) tapOrder(choice);
      else handleChoice(btn, { id: choice.id });
    });
    choicesGridEl.appendChild(btn);
  });

  currentTarget = quizProgressItem(q, category, q.sequence ? q.sequence[q.sequence.length - 1] : q.answer);

  if (q.speakSound) speakQuizSound(q.say, category);
  else speakForCategory(q.say, category);
}

function speakQuizSound(text, category) {
  if (!soundEnabled || !('speechSynthesis' in window)) return;
  const english = isEnglishCategory(category) || /^[a-z]$/i.test(text);
  if (english) speakEnglish(PHONEMES[String(text).toLowerCase()] || text, 0.7, true);
  else speakArabic(text, null, true);
}

// Ascending order: smallest first. Each tap fills the next slot.
function tapOrder(choice) {
  if (!orderState.answer) return;
  if (orderState.picked.length >= orderState.answer.length) return;
  const expected = orderState.answer[orderState.picked.length];
  const slots = document.getElementById('orderSlots');

  orderState.picked.push(choice.id);
  if (slots) {
    const slot = slots.children[orderState.picked.length - 1];
    if (slot) {
      slot.textContent = arNum(Number(choice.id));
      slot.classList.add('filled');
    }
  }

  if (choice.id !== expected) {
    playTryAgainSound();
    if (orderState.progress) GameProgress.record(orderState.progress, false);
    if (slots) slots.classList.add('wrong');
    feedbackBannerEl.textContent = `حاول تاني يا ${CHILD_NAME}! 💪`;
    feedbackBannerEl.className = 'feedback-banner feedback-try';
    speakArabic('حَاوِل تَانِي يَا حَمْزَة');
    setTimeout(() => {
      orderState.picked = [];
      if (slots) {
        slots.classList.remove('wrong');
        [].slice.call(slots.children).forEach((sl) => {
          sl.textContent = '';
          sl.classList.remove('filled');
        });
      }
    }, 1100);
    return;
  }

  if (orderState.picked.length === orderState.answer.length) {
    if (slots) slots.classList.add('correct');
    handleChoice(slots, { id: orderState.answer[orderState.answer.length - 1] });
  }
}

function nextQuestion() {
  locked = false;
  roundNumber++;
  advanceToken++;
  orderState = { picked: [], answer: null, category: null };
  feedbackBannerEl.textContent = '';
  feedbackBannerEl.className = 'feedback-banner';

  if (isQuiz(currentCategory)) {
    runQuizRound(currentCategory);
    return;
  }

  const catData = DATA[currentCategory];
  const pool = catData.items.filter((i) => i.id !== lastTargetId);
  // Spaced repetition: an item he keeps getting wrong comes up far more often
  // than one he has answered right several times in a row.
  const target = GameProgress.pickWeighted(pool, (item) => `${currentCategory}:${item.id}`)
    || catData.items[0];
  lastTargetId = target.id;
  // The round keeps the item itself (the word, the colour, the drawing) and
  // adds the fields the progress record needs.
  currentTarget = Object.assign({}, target, {
    key: `${currentCategory}:${target.id}`,
    label: itemLabelFor(currentCategory, target),
    category: currentCategory
  });

  const distractorPool = currentCategory === 'phonics'
    ? catData.items.filter((i) => i.family === target.family && i.id !== target.id)
    : catData.items.filter((i) => i.id !== target.id);
  const distractors = shuffle(distractorPool).slice(0, 2);
  const choices = shuffle([target, ...distractors]);

  categoryBadgeEl.textContent = catData.title;
  roundProgressEl.textContent = `سؤال ${toArabicDigits(roundNumber)}`;

  const qText = buildQuestionText(currentCategory, target);
  questionTextEl.textContent = qText;
  speakBtn.classList.toggle('hidden', isWordGame(currentCategory) || isSpelling(currentCategory));

  if (isSpelling(currentCategory)) {
    renderSpellRound(target, currentCategory);
    blendStripEl.classList.remove('hidden');
  } else if (isWordGame(currentCategory)) {
    renderWordPrompt(target);
    blendStripEl.classList.remove('hidden');
  } else {
    blendStripEl.classList.add('hidden');
    blendStripEl.innerHTML = '';
  }

  choicesGridEl.classList.toggle('word-game', isWordGame(currentCategory));
  choicesGridEl.classList.toggle('letter-bank', isSpelling(currentCategory));
  choicesGridEl.innerHTML = '';

  if (isSpelling(currentCategory)) {
    renderLetterBank(target, currentCategory);
    replaySounds(target, currentCategory);
    return;
  }

  choices.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'choice-card';
    btn.setAttribute('aria-label', item.name || item.word || item.display);
    btn.innerHTML = renderChoiceContent(currentCategory, item);
    btn.addEventListener('click', () => handleChoice(btn, item));
    choicesGridEl.appendChild(btn);
  });

  if (isWordGame(currentCategory)) {
    // letter by letter, then the whole word, the way his book does it
    soundOutWord(target, currentCategory);
  } else {
    speakArabic(buildSpeechText(currentCategory, target));
  }
}

let spellState = { letters: [], target: null, category: null };

// Spelling: a drawing as the clue, empty slots to fill, and big letter buttons.
// A four-year-old taps letters, never the phone keyboard.
function renderSpellRound(item, category) {
  const arabic = isArabicCategory(category);
  const parts = wordParts(item, category);
  spellState = { letters: [], target: item, category };

  renderWordPrompt(item);

  const slots = document.createElement('div');
  slots.className = 'spell-slots';
  slots.id = 'spellSlots';
  slots.setAttribute('dir', arabic ? 'rtl' : 'ltr');
  parts.forEach(() => {
    const slot = document.createElement('span');
    slot.className = 'spell-slot';
    slots.appendChild(slot);
  });

  const clearBtn = document.createElement('button');
  clearBtn.type = 'button';
  clearBtn.className = 'spell-clear';
  clearBtn.textContent = '↺';
  clearBtn.setAttribute('aria-label', 'امسح');
  clearBtn.addEventListener('click', () => {
    spellState.letters = [];
    updateSpellSlots();
  });

  const reveal = document.getElementById('phonicsReveal');
  blendStripEl.insertBefore(slots, reveal);
  blendStripEl.insertBefore(clearBtn, reveal);
}

function updateSpellSlots() {
  const slots = document.getElementById('spellSlots');
  if (!slots || slots.classList.contains('joined')) return;
  [...slots.children].forEach((slot, i) => {
    const ch = spellState.letters[i];
    slot.textContent = ch || '';
    slot.classList.toggle('filled', !!ch);
  });
}

function renderLetterBank(item, category) {
  const arabic = isArabicCategory(category);
  const parts = wordParts(item, category);
  const bare = parts.map((ch) => ch.replace(FATHA, ''));
  const alphabet = (arabic ? AR_LETTERS : EN_LETTERS).filter((ch) => !bare.includes(ch));
  const extras = shuffle(alphabet).slice(0, 3).map((ch) => (arabic ? ch + FATHA : ch));
  const bank = shuffle([...parts, ...extras]);

  bank.forEach((ch) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'choice-card letter-tile';
    btn.setAttribute('aria-label', ch);
    btn.textContent = ch;
    btn.addEventListener('click', () => tapSpellLetter(ch, btn));
    choicesGridEl.appendChild(btn);
  });
}

function tapSpellLetter(ch, btn) {
  const { target, category } = spellState;
  if (!target) return;
  const parts = wordParts(target, category);
  if (spellState.letters.length >= parts.length) return;

  spellState.letters.push(ch);
  updateSpellSlots();
  speakSpellLetter(ch, category);

  if (spellState.letters.length < parts.length) return;

  const slots = document.getElementById('spellSlots');
  if (spellState.letters.join('') === parts.join('')) {
    mergeSpellWord(target, category);
    handleChoice(slots, target);
  } else {
    playTryAgainSound();
    if (slots) slots.classList.add('wrong');
    const tryMsg = `حاول تاني يا ${CHILD_NAME}! 💪`;
    feedbackBannerEl.textContent = tryMsg;
    feedbackBannerEl.className = 'feedback-banner feedback-try';
    speakArabic('حَاوِل تَانِي يَا حَمْزَة');
    setTimeout(() => {
      if (slots) slots.classList.remove('wrong');
      spellState.letters = [];
      updateSpellSlots();
      replaySounds(target, category);
    }, 1100);
  }
}

// The finished word becomes one string so the browser shapes it as a word:
// "شعر", not three isolated letters sitting in boxes. The empty slots and the
// tappable tiles stay per-letter, because those are tiles.
function mergeSpellWord(item, category) {
  if (!isArabicCategory(category)) return;
  const slots = document.getElementById('spellSlots');
  if (!slots) return;
  slots.classList.add('joined');
  slots.innerHTML = '';
  const word = document.createElement('span');
  word.className = 'joined-word spell-joined';
  word.setAttribute('dir', 'rtl');
  word.textContent = wordText(item, category);
  slots.appendChild(word);
}

function speakSpellLetter(ch, category) {
  if (!soundEnabled || !('speechSynthesis' in window)) return;
  if (isArabicCategory(category)) speakArabic(ch, null, true);
  else speakEnglish(PHONEMES[ch] || ch, 0.7, true);
}

// The word card from his book: a drawing, the letters with a dot under each one
// and a left-to-right arrow, and the voice saying the sounds then the word.
function renderWordPrompt(item) {
  blendStripEl.innerHTML = '';

  const pic = document.createElement('div');
  pic.className = 'phonics-pic';
  pic.setAttribute('aria-hidden', 'true');
  pic.textContent = item.emoji;

  const listen = document.createElement('button');
  listen.type = 'button';
  listen.className = 'listen-btn';
  listen.innerHTML = '<span aria-hidden="true">🔊</span> اسمع تاني';
  listen.addEventListener('click', () => replaySounds(item, currentCategory));

  const reveal = document.createElement('div');
  reveal.className = 'phonics-reveal';
  reveal.id = 'phonicsReveal';

  blendStripEl.appendChild(pic);
  blendStripEl.appendChild(listen);
  blendStripEl.appendChild(reveal);
}

// One letter box: the letter with its dot underneath.
function letterBox(ch) {
  const span = document.createElement('span');
  span.className = 'blend-letter';
  span.innerHTML = `<span class="blend-glyph">${ch}</span><span class="blend-dot" aria-hidden="true"></span>`;
  return span;
}

// The whole word as the book shows it: letters, dots, arrow underneath.
function buildWordStrip(item, category) {
  const arabic = isArabicCategory(category);
  const wrap = document.createElement('div');
  wrap.className = 'blend-strip-card';
  wrap.setAttribute('dir', arabic ? 'rtl' : 'ltr');

  const row = document.createElement('div');
  row.className = 'blend-row';
  wordParts(item, category).forEach((ch) => row.appendChild(letterBox(ch)));

  const arrow = document.createElement('div');
  arrow.className = 'blend-arrow';
  arrow.setAttribute('aria-hidden', 'true');
  arrow.textContent = arabic ? '⟵' : '⟶';

  wrap.appendChild(row);
  wrap.appendChild(arrow);
  return wrap;
}

// After a correct answer the word appears next to its drawing, like the book.
function revealWord(item, category) {
  const reveal = document.getElementById('phonicsReveal');
  if (!reveal) return;
  const arabic = isArabicCategory(category);

  // drawing on one side, the letters with their dots and the whole word on the
  // other, the way the page in his book shows a word
  const row = document.createElement('div');
  row.className = 'reveal-row';
  row.setAttribute('dir', arabic ? 'rtl' : 'ltr');

  const pic = document.querySelector('#blendStrip .phonics-pic');
  if (pic) row.appendChild(pic);

  const wordCol = document.createElement('div');
  wordCol.className = 'reveal-word-col';
  if (arabic) {
    // One string, never one span per letter. Arabic letters only take their
    // joined shapes when they are shaped together, so a word built out of
    // separate spans reads "ش ع ر" instead of "شعر".
    const joined = document.createElement('span');
    joined.className = 'joined-word joined-word-main';
    joined.setAttribute('dir', 'rtl');
    joined.textContent = wordText(item, category);
    wordCol.appendChild(joined);
  } else {
    wordCol.appendChild(buildWordStrip(item, category));

    const label = document.createElement('span');
    label.className = 'blend-word';
    label.setAttribute('dir', 'ltr');
    label.textContent = wordText(item, category);
    wordCol.appendChild(label);
  }

  row.appendChild(wordCol);
  reveal.innerHTML = '';
  reveal.appendChild(row);
}

// "c ... a ... t ... cat": each sound on its own, then the blended word.
function replaySounds(item, category) {
  if (isSpelling(category)) soundOutLetters(item, category);
  else soundOutWord(item, category);
}

// Spelling round: the sounds only, one after the other, with no whole word at
// the end, because the child has to build the word himself.
function soundOutLetters(item, category) {
  const arabic = isArabicCategory(category);
  const parts = wordParts(item, category);
  const STEP = arabic ? 850 : 720;

  if (!soundEnabled || !('speechSynthesis' in window)) return;

  parts.forEach((ch, i) => {
    setTimeout(() => {
      if (arabic) speakArabic(ch, null, i === 0);
      else speakEnglish(PHONEMES[ch] || ch, 0.7, i === 0);
    }, i * STEP);
  });
}

function soundOutWord(item, category, onDone) {
  const arabic = isArabicCategory(category);
  const parts = wordParts(item, category);
  const whole = wordText(item, category);
  const STEP = arabic ? 850 : 720;

  if (!soundEnabled || !('speechSynthesis' in window)) {
    if (typeof onDone === 'function') onDone();
    return;
  }

  parts.forEach((ch, i) => {
    setTimeout(() => {
      if (arabic) speakArabic(ch, null, i === 0);
      else speakEnglish(PHONEMES[ch] || ch, 0.7, i === 0);
    }, i * STEP);
  });
  setTimeout(() => {
    if (arabic) speakArabic(whole, null, false);
    else speakEnglish(whole, 0.85, false);
  }, parts.length * STEP + 180);

  if (typeof onDone === 'function') setTimeout(onDone, parts.length * STEP + 1600);
}

function handleChoice(btn, item) {
  if (locked) return;

  if (item.id === currentTarget.id) {
    locked = true;
    if (btn) btn.classList.add('correct');
    GameProgress.record(currentTarget, true);
    stars = GameProgress.addStar();
    updateStarsUI();
    playSuccessSound();
    launchConfetti();

    if (isWordGame(currentCategory) || isSpelling(currentCategory)) {
      revealWord(currentTarget, currentCategory);
    }

    const praise = PRAISES[Math.floor(Math.random() * PRAISES.length)];
    feedbackBannerEl.textContent = praise.text;
    feedbackBannerEl.className = 'feedback-banner feedback-good';

    // Move on only after the praise has been heard. The old 1.5s timer cut the
    // spoken praise off mid-word because the next question cancels speech.
    const MIN_PRAISE_MS = 1600;
    const MAX_PRAISE_MS = 5000;
    const token = advanceToken;
    const shownAt = Date.now();
    let advanced = false;
    const advance = () => {
      if (advanced) return;
      advanced = true;
      const wait = Math.max(0, MIN_PRAISE_MS - (Date.now() - shownAt));
      setTimeout(() => {
        if (token !== advanceToken) return;
        if (!gameScreen.classList.contains('hidden')) nextQuestion();
      }, wait);
    };
    setTimeout(advance, MAX_PRAISE_MS);
    speakArabic(praise.say, advance);
  } else {
    btn.classList.remove('wrong');
    void btn.offsetWidth;
    btn.classList.add('wrong');
    playTryAgainSound();
    GameProgress.record(currentTarget, false);

    if (isWordGame(currentCategory) || isSpelling(currentCategory)) {
      setTimeout(() => replaySounds(item, currentCategory), 700);
    }

    const tryMsg = `حاول تاني يا ${CHILD_NAME}! 💪`;
    feedbackBannerEl.textContent = tryMsg;
    feedbackBannerEl.className = 'feedback-banner feedback-try';
    speakArabic('حَاوِل تَانِي يَا حَمْزَة');
  }
}

function startCategory(category) {
  currentCategory = category;
  roundNumber = 0;
  advanceToken++;
  lastTargetId = null;
  lastQuizKey = null;
  showScreen('game');
  nextQuestion();
}

function goHome() {
  advanceToken++;
  showScreen('home');
}

// One screen at a time: home, the game, the settings, and one player's progress.
function showScreen(name) {
  const screens = { home: homeScreen, game: gameScreen, settings: settingsScreen, progress: progressScreen };
  Object.keys(screens).forEach((key) => {
    if (screens[key]) screens[key].classList.toggle('hidden', key !== name);
  });
  homeBtn.classList.toggle('hidden', name === 'home');
  if (settingsBtn) settingsBtn.classList.toggle('hidden', name !== 'home');
  if (name !== 'game' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
}

document.querySelectorAll('.cat-card').forEach((btn) => {
  btn.addEventListener('click', () => startCategory(btn.dataset.category));
});

homeBtn.addEventListener('click', goHome);

speakBtn.addEventListener('click', () => {
  if (currentCategory && currentTarget) {
    speakArabic(buildSpeechText(currentCategory, currentTarget));
  }
});

soundBtn.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  soundIcon.textContent = soundEnabled ? '🔊' : '🔇';
  soundBtn.setAttribute('aria-pressed', String(soundEnabled));
  if (!soundEnabled && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
});

// PWA Install Prompt
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  installBtn.classList.remove('hidden');
});

installBtn.addEventListener('click', async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  installBtn.classList.add('hidden');
});

// Register Service Worker for Offline PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// Warm the voice list at start-up so the first tap already knows which English
// and Arabic voices are available.
if ('speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
  const refresh = () => {
    voicesReady = voicesList().length > 0;
    window.speechSynthesis.getVoices();
  };
  try {
    window.speechSynthesis.addEventListener('voiceschanged', refresh);
  } catch {
    window.speechSynthesis.onvoiceschanged = refresh;
  }
  refresh();
}

// ---------------------------------------------------------------------------
// Settings: the players, and the screen that shows what one of them gets wrong
// ---------------------------------------------------------------------------

function categoryTitle(category) {
  if (QUIZZES[category]) return QUIZZES[category].title;
  if (DATA[category]) return DATA[category].title;
  return category;
}

function playerRow(player, isActive, canDelete) {
  const li = document.createElement('li');
  li.className = 'player-row' + (isActive ? ' player-row-active' : '');

  const pick = document.createElement('button');
  pick.type = 'button';
  pick.className = 'player-pick';
  pick.innerHTML = `<span class="player-name">${player.name}</span>`
    + `<span class="player-stars"><span aria-hidden="true">⭐</span> ${toArabicDigits(GameProgress.stars(player.id))}</span>`
    + (isActive ? '<span class="player-badge">بيلعب دلوقتي</span>' : '');
  pick.addEventListener('click', () => {
    if (isActive) return;
    applyPlayer(player.id);
    goHome();
  });

  const progress = document.createElement('button');
  progress.type = 'button';
  progress.className = 'icon-btn small';
  progress.setAttribute('aria-label', `تقدم ${player.name}`);
  progress.innerHTML = '<span aria-hidden="true">📊</span>';
  progress.addEventListener('click', () => openProgress(player.id));

  li.appendChild(pick);
  li.appendChild(progress);

  if (canDelete) {
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'icon-btn small danger';
    remove.setAttribute('aria-label', `امسح ${player.name}`);
    remove.innerHTML = '<span aria-hidden="true">✕</span>';
    remove.addEventListener('click', () => {
      if (!window.confirm(`نمسح ${player.name} وكل تقدمه؟`)) return;
      const wasActive = GameProgress.activePlayerId() === player.id;
      GameProgress.deletePlayer(player.id);
      if (wasActive) applyPlayer(GameProgress.activePlayerId());
      renderPlayerList();
    });
    li.appendChild(remove);
  }

  return li;
}

function renderPlayerList() {
  if (!playerListEl) return;
  const data = GameProgress.loadPlayers();
  playerListEl.innerHTML = '';
  data.list.forEach((player) => {
    playerListEl.appendChild(playerRow(player, player.id === data.active, data.list.length > 1 && player.id !== 'p1'));
  });
  if (progressNameInlineEl) progressNameInlineEl.textContent = GameProgress.activePlayer().name;
}

// The progress screen: what this player gets wrong most, worst first.
function renderProgress(playerId) {
  const data = GameProgress.loadPlayers();
  const player = data.list.find((p) => p.id === playerId) || GameProgress.activePlayer();
  const stats = GameProgress.summary(player.id);
  progressTitleEl.textContent = `تقدم ${player.name} 📊`;

  if (!stats.answered) {
    progressSummaryEl.textContent = 'لسه مفيش إجابات متسجلة. العب شوية وبعدين شوف هنا.';
  } else {
    progressSummaryEl.textContent = `${toArabicDigits(stats.answered)} إجابة: ${toArabicDigits(stats.right)} صح و${toArabicDigits(stats.wrong)} غلط — دقة ${toArabicDigits(stats.accuracy)}٪`;
  }

  progressListEl.innerHTML = '';
  const weak = GameProgress.weakItems(player.id, 24);

  if (!weak.length) {
    if (stats.answered) {
      const empty = document.createElement('p');
      empty.className = 'progress-empty';
      empty.textContent = 'تمام! مفيش حاجة بيتلخبط فيها دلوقتي 🌟';
      progressListEl.appendChild(empty);
    }
    return;
  }

  // Grouped by game, so "الأحمر" sits under الألوان and "ب" under الحروف.
  const groups = new Map();
  weak.forEach((rec) => {
    const key = rec.category || 'other';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(rec);
  });

  groups.forEach((items, category) => {
    const section = document.createElement('div');
    section.className = 'progress-group';

    const heading = document.createElement('h3');
    heading.className = 'panel-title';
    heading.textContent = categoryTitle(category);
    section.appendChild(heading);

    items.forEach((rec) => {
      const row = document.createElement('div');
      row.className = 'weak-row';

      const label = document.createElement('span');
      label.className = 'weak-label';
      label.textContent = rec.label;

      const counts = document.createElement('span');
      counts.className = 'weak-counts';
      counts.innerHTML = `<span class="chip chip-wrong">غلط ${toArabicDigits(rec.wrong)}</span>`
        + `<span class="chip chip-right">صح ${toArabicDigits(rec.right)}</span>`;

      row.appendChild(label);
      row.appendChild(counts);
      section.appendChild(row);
    });

    progressListEl.appendChild(section);
  });
}

function openProgress(playerId) {
  renderProgress(playerId);
  showScreen('progress');
}

// Switching player: his own stars, his own name, his own record.
function applyPlayer(playerId) {
  const player = GameProgress.setActive(playerId);
  setChildName(player.name);
  stars = GameProgress.stars(player.id);
  roundNumber = 0;
  if (welcomeTitleEl) welcomeTitleEl.textContent = `أهلاً يا ${CHILD_NAME} البطل! 👋`;
  updateStarsUI();
  renderPlayerList();
}

if (settingsBtn) {
  settingsBtn.addEventListener('click', () => {
    addPlayerErrorEl.classList.add('hidden');
    renderPlayerList();
    showScreen('settings');
  });
}

if (openProgressBtn) {
  openProgressBtn.addEventListener('click', () => openProgress(GameProgress.activePlayerId()));
}

if (addPlayerForm) {
  addPlayerForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const typed = newPlayerNameEl.value.trim();
    const player = GameProgress.addPlayer(typed);
    if (!player) {
      addPlayerErrorEl.textContent = typed ? 'الاسم ده موجود بالفعل.' : 'اكتب اسم اللاعب الأول.';
      addPlayerErrorEl.classList.remove('hidden');
      return;
    }
    addPlayerErrorEl.classList.add('hidden');
    newPlayerNameEl.value = '';
    applyPlayer(player.id);
    goHome();
  });
}

applyPlayer(GameProgress.activePlayerId());

