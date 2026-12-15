const CHILD_NAME = 'حمزة';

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
      { id: 'alef', display: 'أ', speak: 'حرف الألف، أسد', word: 'أسد', emoji: '🦁' },
      { id: 'baa', display: 'ب', speak: 'حرف الباء، بطة', word: 'بطة', emoji: '🦆' },
      { id: 'taa', display: 'ت', speak: 'حرف التاء، تفاحة', word: 'تفاحة', emoji: '🍎' },
      { id: 'thaa', display: 'ث', speak: 'حرف الثاء، ثعلب', word: 'ثعلب', emoji: '🦊' },
      { id: 'jeem', display: 'ج', speak: 'حرف الجيم، جمل', word: 'جمل', emoji: '🐪' },
      { id: 'haa', display: 'ح', speak: 'حرف الحاء، حصان', word: 'حصان', emoji: '🐴' },
      { id: 'khaa', display: 'خ', speak: 'حرف الخاء، خروف', word: 'خروف', emoji: '🐑' },
      { id: 'dal', display: 'د', speak: 'حرف الدال، دب', word: 'دب', emoji: '🐻' },
      { id: 'zay', display: 'ز', speak: 'حرف الزاي، زرافة', word: 'زرافة', emoji: '🦒' },
      { id: 'seen', display: 'س', speak: 'حرف السين، سمكة', word: 'سمكة', emoji: '🐟' },
      { id: 'sheen', display: 'ش', speak: 'حرف الشين، شمس', word: 'شمس', emoji: '☀️' },
      { id: 'ain', display: 'ع', speak: 'حرف العين، عنب', word: 'عنب', emoji: '🍇' },
      { id: 'faa', display: 'ف', speak: 'حرف الفاء، فيل', word: 'فيل', emoji: '🐘' },
      { id: 'qaf', display: 'ق', speak: 'حرف القاف، قطة', word: 'قطة', emoji: '🐱' },
      { id: 'kaf', display: 'ك', speak: 'حرف الكاف، كلب', word: 'كلب', emoji: '🐶' },
      { id: 'meem', display: 'م', speak: 'حرف الميم، موز', word: 'موز', emoji: '🍌' }
    ]
  }
};

const PRAISES = [
  `برافو يا ${CHILD_NAME}! ⭐`,
  `شاطر يا بطل! 🎉`,
  `ممتاز يا ${CHILD_NAME}! 🌟`,
  `هايل يا حبيبي! 👏`
];

let stars = Number(localStorage.getItem('hamza_stars') || 0);
let soundEnabled = true;
let currentCategory = null;
let currentTarget = null;
let lastTargetId = null;
let roundNumber = 0;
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

function speakArabic(text) {
  if (!soundEnabled || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'ar-EG';
    utter.rate = 0.88;
    utter.pitch = 1.12;

    const voices = window.speechSynthesis.getVoices();
    const arVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('ar'));
    if (arVoice) utter.voice = arVoice;

    window.speechSynthesis.speak(utter);
  } catch {
    // fallback للمؤثرات الصوتية فقط
  }
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildQuestionText(category, item) {
  if (category === 'colors') return `فين ${item.speak} يا ${CHILD_NAME}؟`;
  if (category === 'animals') return `فين ${item.name} يا ${CHILD_NAME}؟`;
  if (category === 'numbers') return `فين ${item.name} يا ${CHILD_NAME}؟`;
  if (category === 'letters') return `فين ${item.speak} يا ${CHILD_NAME}؟`;
  return `اختار الصح يا ${CHILD_NAME}!`;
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
  return '';
}

function nextQuestion() {
  locked = false;
  roundNumber++;
  feedbackBannerEl.textContent = '';
  feedbackBannerEl.className = 'feedback-banner';

  const catData = DATA[currentCategory];
  const pool = catData.items.filter((i) => i.id !== lastTargetId);
  const target = pool[Math.floor(Math.random() * pool.length)];
  lastTargetId = target.id;
  currentTarget = target;

  const distractors = shuffle(catData.items.filter((i) => i.id !== target.id)).slice(0, 2);
  const choices = shuffle([target, ...distractors]);

  categoryBadgeEl.textContent = catData.title;
  roundProgressEl.textContent = `سؤال ${toArabicDigits(roundNumber)}`;

  const qText = buildQuestionText(currentCategory, target);
  questionTextEl.textContent = qText;

  choicesGridEl.innerHTML = '';
  choices.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'choice-card';
    btn.setAttribute('aria-label', item.name || item.word || item.display);
    btn.innerHTML = renderChoiceContent(currentCategory, item);
    btn.addEventListener('click', () => handleChoice(btn, item));
    choicesGridEl.appendChild(btn);
  });

  speakArabic(qText);
}

function handleChoice(btn, item) {
  if (locked) return;

  if (item.id === currentTarget.id) {
    locked = true;
    btn.classList.add('correct');
    stars++;
    updateStarsUI();
    playSuccessSound();
    launchConfetti();

    const praise = PRAISES[Math.floor(Math.random() * PRAISES.length)];
    feedbackBannerEl.textContent = praise;
    feedbackBannerEl.className = 'feedback-banner feedback-good';
    speakArabic(praise.replace(/[⭐🎉🌟👏]/g, ''));

    setTimeout(() => {
      if (!gameScreen.classList.contains('hidden')) {
        nextQuestion();
      }
    }, 1500);
  } else {
    btn.classList.remove('wrong');
    void btn.offsetWidth;
    btn.classList.add('wrong');
    playTryAgainSound();

    const tryMsg = `حاول تاني يا ${CHILD_NAME}! 💪`;
    feedbackBannerEl.textContent = tryMsg;
    feedbackBannerEl.className = 'feedback-banner feedback-try';
    speakArabic(`حاول تاني يا ${CHILD_NAME}`);
  }
}

function startCategory(category) {
  currentCategory = category;
  roundNumber = 0;
  lastTargetId = null;
  homeScreen.classList.add('hidden');
  gameScreen.classList.remove('hidden');
  homeBtn.classList.remove('hidden');
  nextQuestion();
}

function goHome() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  gameScreen.classList.add('hidden');
  homeScreen.classList.remove('hidden');
  homeBtn.classList.add('hidden');
}

document.querySelectorAll('.cat-card').forEach((btn) => {
  btn.addEventListener('click', () => startCategory(btn.dataset.category));
});

homeBtn.addEventListener('click', goHome);

speakBtn.addEventListener('click', () => {
  if (currentCategory && currentTarget) {
    speakArabic(buildQuestionText(currentCategory, currentTarget));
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

// Preload speech voices
if ('speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

updateStarsUI();
