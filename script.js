
const $ = (id) => document.getElementById(id);
const screens = [...document.querySelectorAll('.screen')];

const unlocked = {
  clues: true,
  memory: false,
  gift: false,
  wishes: false
};

const completed = {
  memory: false,
  gift: false,
  wishes: false
};

const answers = ['18-6-2026', '1-7-1999', 'يا جميل'];

let solved = [false, false, false];
let remaining = [0, 1, 2, 3];
let currentMemory = null;
let rotation = 0;
let revealedStars = new Set();

/* التنقل بين الشاشات */
function show(id) {
  const target = $(id);
  if (!target) return;

  if (document.activeElement) {
    document.activeElement.blur();
  }

  screens.forEach(screen => {
    const current = screen === target;

    screen.classList.toggle('active', current);
    screen.style.display = current
      ? (id === 'welcome' ? 'flex' : 'block')
      : 'none';

    screen.setAttribute('aria-hidden', String(!current));
  });

  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

/* إظهار شاشة البداية فقط عند تحميل الموقع */
screens.forEach(screen => {
  const isWelcome = screen.id === 'welcome';

  screen.classList.toggle('active', isWelcome);
  screen.style.display = isWelcome
    ? 'flex'
    : 'none';

  screen.setAttribute('aria-hidden', String(!isWelcome));
});

/* زر البداية */
$('startButton').addEventListener('click', (event) => {
  event.preventDefault();
  show('world');
});

/* أزرار العودة للعالم */
document.querySelectorAll('[data-back]').forEach(button => {
  button.addEventListener('click', (event) => {
    event.preventDefault();
    show('world');
  });
});

/* أبواب العالم */
document.querySelectorAll('.door-card').forEach(card => {
  card.addEventListener('click', (event) => {
    event.preventDefault();

    const room = card.dataset.room;

    if (!unlocked[room]) return;

    show(room);

    if (room === 'memory') {
      drawWheel();
    }
  });
});

/* تحديث حالة الأبواب */
function updateWorld() {
  ['memory', 'gift', 'wishes'].forEach(room => {
    const card = document.querySelector(`[data-room="${room}"]`);

    card.classList.toggle('locked', !unlocked[room]);

    $(`status-${room}`).textContent = unlocked[room]
      ? (completed[room] ? 'اكتمل ✦' : 'مفتوح ✧')
      : 'مغلق 🔒';
  });

  const count = Object.values(completed).filter(Boolean).length;

  $('progressText').textContent = `تم إنجاز ${count} من 3 غرف`;
  $('finalShortcut').disabled = count !== 3;
}

/* البوابة الأخيرة */
$('finalShortcut').addEventListener('click', (event) => {
  event.preventDefault();

  if (Object.values(completed).every(Boolean)) {
    show('final');
  }
});

/* توحيد الإجابات */
function normalizeText(value) {
  return value.trim()
    .replace(/ـ/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/[\s-]+/g, ' ');
}

function normalizeDate(value) {
  const western = value
    .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
    .replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));

  const parts = western
    .split(/[^0-9]+/)
    .filter(Boolean)
    .map(Number);

  return parts.length === 3 ? parts.join('-') : '';
}

/* فحص مفاتيح الألغاز */
document.querySelectorAll('[data-check]').forEach(button => {
  button.addEventListener('click', (event) => {
    event.preventDefault();

    const index = Number(button.dataset.check);

    if (solved[index]) return;

    const value = $('answer-' + index).value;

    const correct = index === 2
      ? normalizeText(value) === normalizeText(answers[index])
      : normalizeDate(value) === normalizeDate(answers[index]);

    if (!correct) {
      $('feedback-' + index).textContent =
        'مش هاد المفتاح… جرّبوا مرة ثانية 🤍';
      return;
    }

    solved[index] = true;

    $('feedback-' + index).textContent =
      'إجابة صحيحة! انفتح باب جديد ✨';

    $('answer-' + index).disabled = true;
    button.disabled = true;

    if (index === 0) {
      unlocked.memory = true;
      $('clue-card-1').classList.remove('is-disabled');
      $('answer-1').disabled = false;
      document.querySelector('[data-check="1"]').disabled = false;
    }

    if (index === 1) {
      unlocked.gift = true;
      $('clue-card-2').classList.remove('is-disabled');
      $('answer-2').disabled = false;
      document.querySelector('[data-check="2"]').disabled = false;
    }

    if (index === 2) {
      unlocked.wishes = true;
    }

    updateWorld();
  });
});

/* إدخال الإجابات بزر Enter */
[0, 1, 2].forEach(index => {
  $('answer-' + index).addEventListener('keydown', event => {
    if (event.key === 'Enter') {
      document.querySelector(`[data-check="${index}"]`).click();
    }
  });
});

/* محتوى عجلة الذكريات */
const memories = [
  {
    title: 'لحظة خاصة',
    text: 'يمكن بالنسبة للعالم مجرد صور… بس بالنسبة إلنا حكايات صغيرة، وضحكات، وتفاصيل بنحب نرجعلها كل ما اشتقنا.',
    type: 'photos',
    files: [
      'IMG-20260613-WA0026.jpg',
      'IMG-20261219-WA0002.jpg',
      'IMG-20261219-WA0006.jpg',
      'IMG-20261219-WA0010.jpg'
    ]
  },
  {
    title: 'أول لقاء',
    text: 'أول لقاء… لبداية الحكاية. 🤍',
    type: 'video',
    file: 'lv_0_20261220221441.mp4'
  },
  {
    title: 'ضحكة لا تُنسى',
    text: 'مش كل الذكريات بدها كلام… في ذكريات كل ما نتذكرها بنضحك من قلبنا. 😂🤍',
    type: 'video',
    file: 'lv_0_20261220221746.mp4'
  },
  {
    title: 'ذكرى بالعمر',
    text: 'ومن بين كل الأيام، كان هاد اليوم إله مكان مختلف… اليوم اللي صارت فيه الحكاية وعد، وصار للحب ذكرى بنرجعلها طول العمر. 🤍',
    type: 'photo',
    file: 'IMG-20260619-WA0110.jpg'
  }
];

/* رسم العجلة */
function drawWheel() {
  const wheel = $('wheel');

  const labels = [
    'لحظة خاصة',
    'أول لقاء',
    'ضحكة لا تُنسى',
    'ذكرى بالعمر'
  ];

  const available = remaining.map(i => labels[i]);

  wheel.style.background = remaining.length
    ? `conic-gradient(${remaining.map((v, i) =>
        `${['#3b2d18', '#171512', '#4b391f', '#211b13'][v]} ${i * 100 / remaining.length}% ${(i + 1) * 100 / remaining.length}%`
      ).join(',')})`
    : 'conic-gradient(#302719 0 100%)';

  wheel.querySelectorAll('.wheel-label').forEach(node => node.remove());

  available.forEach((label, i) => {
    const node = document.createElement('span');

    node.className = 'wheel-label';
    node.textContent = label;

    const angle = (i + 0.5) * (360 / available.length);

    node.style.cssText =
      `position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(${angle}deg) translateY(-${Math.min(112, wheel.clientWidth * 0.34)}px) rotate(${-angle}deg);font-size:clamp(9px,2.6vw,12px);color:#f2d99f;white-space:nowrap;pointer-events:none`;

    wheel.appendChild(node);
  });

  $('wheelRemaining').textContent = `باقي ${remaining.length} مفاجآت`;
}

/* تدوير العجلة */
function spinWheel() {
  if (!remaining.length || currentMemory !== null) return;

  const chosenPosition = Math.floor(Math.random() * remaining.length);

  currentMemory = remaining[chosenPosition];

  const sector = 360 / remaining.length;

  const target =
    (360 - (chosenPosition * sector + sector / 2) + 360) % 360;

  rotation +=
    360 * 5 + ((target - (rotation % 360) + 360) % 360);

  $('wheel').style.transform = `rotate(${rotation}deg)`;

  $('spinButton').disabled = true;

  window.setTimeout(() => showMemory(currentMemory), 4300);
}

/* إظهار الذكرى المختارة */
function showMemory(index) {
  const item = memories[index];

  $('memoryTitle').textContent = item.title;
  $('memoryText').textContent = item.text;

  const media = $('memoryMedia');
  media.innerHTML = '';

  if (item.type === 'photos') {
    const grid = document.createElement('div');
    grid.className = 'photo-grid';

    item.files.forEach(file => {
      const img = document.createElement('img');

      img.src = file;
      img.alt = 'ذكرى من الحكاية';

      img.addEventListener('click', () => openLightbox(file));

      grid.appendChild(img);
    });

    media.appendChild(grid);

  } else if (item.type === 'video') {
    const video = document.createElement('video');

    video.src = item.file;
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';

    media.appendChild(video);

  } else {
    const img = document.createElement('img');

    img.src = item.file;
    img.alt = 'ذكرى الخطوبة';

    img.addEventListener('click', () => openLightbox(item.file));

    media.appendChild(img);
  }

  $('memoryResult').classList.remove('hidden');
  $('spinButton').classList.add('hidden');
}

$('spinButton').addEventListener('click', (event) => {
  event.preventDefault();
  spinWheel();
});

/* الانتقال للذكرى التالية */
$('nextSpin').addEventListener('click', (event) => {
  event.preventDefault();

  remaining = remaining.filter(i => i !== currentMemory);

  currentMemory = null;
  rotation = 0;

  $('wheel').style.transform = 'rotate(0deg)';

  $('memoryResult').classList.add('hidden');
  $('spinButton').classList.remove('hidden');
  $('spinButton').disabled = false;

  drawWheel();

  if (!remaining.length) {
    completed.memory = true;
    $('spinButton').textContent = 'اكتملت الحكايات 🤍';
    $('spinButton').disabled = true;
    updateWorld();
  }
});

/* الهدية المخفية */
$('giftBox').addEventListener('click', () => {
  $('giftBox').classList.add('hidden');
  $('giftMessage').classList.remove('hidden');
});

$('claimGift').addEventListener('click', (event) => {
  event.preventDefault();

  $('giftMessage').classList.add('hidden');
  $('giftReveal').classList.remove('hidden');

  completed.gift = true;
  updateWorld();

  const audio = $('giftAudio');
  audio.play().catch(() => {});
});

/* أمنيات مرصد الأحلام */
const wishes = [
  'يا رب أفضل دايمًا المكان اللي ترتاح فيه، والقلب اللي تطمّن جنبه.',
  'يا رب ضحكتنا تفضل منوّرة أيامنا، مهما الدنيا اتغيّرت.',
  'يا رب كل حلم بنحلم بيه سوا، ييجي يوم ونشوفه حقيقة.',
  'يا رب نفضل نختار بعض كل يوم، ونكبر سوا وإيدينا في إيد بعض.'
];

document.querySelectorAll('[data-star]').forEach(star => {
  star.addEventListener('click', () => {
    const index = Number(star.dataset.star);

    if (revealedStars.has(index)) return;

    revealedStars.add(index);
    star.classList.add('lit');

    $('wishMessage').textContent = wishes[index];

    if (revealedStars.size === 4) {
      completed.wishes = true;

      $('moonHint').textContent =
        'كل الأمنيات ظهرت… اضغطوا على القمر.';

      updateWorld();
    }
  });
});

/* إضاءة القمر */
function revealMoon() {
  if (revealedStars.size !== 4) return;

  $('moon').classList.add('lit');

  $('wishMessage').textContent =
    'ولو ليا أمنية واحدة من كل قلبي… فهي إننا نفضل سوا، ونعيش كل اللي لسه بنحلم بيه، وتكون أجمل أيامنا لسه جاية. 🤍';

  $('moonHint').textContent = 'أمنية من القلب… 🤍';
}

$('moon').addEventListener('click', revealMoon);

$('moon').addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    revealMoon();
  }
});

/* رسالة نهاية الفيديو */
$('finalVideo').addEventListener('ended', () => {
  $('finalLetter').classList.remove('hidden');
});

/* عرض الصور المكبرة */
function openLightbox(src) {
  $('lightboxImage').src = src;
  $('lightbox').classList.remove('hidden');
}

$('closeLightbox').addEventListener('click', () => {
  $('lightbox').classList.add('hidden');
});

$('lightbox').addEventListener('click', event => {
  if (event.target === $('lightbox')) {
    $('lightbox').classList.add('hidden');
  }
});

/* إعادة رسم العجلة عند تغيير حجم الشاشة */
window.addEventListener('resize', () => {
  if ($('memory').classList.contains('active')) {
    drawWheel();
  }
});

/* تحديث حالة الموقع */
updateWorld();
