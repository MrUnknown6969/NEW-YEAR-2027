// ===== STAGE NAVIGATION =====
const stages = document.querySelectorAll('.stage');
const progressFill = document.getElementById('progress-fill');
const stageCounter = document.getElementById('stage-counter');
let currentStage = 1;
const totalStages = stages.length;

function goToStage(num) {
  if (num < 1 || num > totalStages) return;
  currentStage = num;

  stages.forEach(s => {
    s.classList.toggle('active', Number(s.dataset.stage) === num);
  });

  progressFill.style.width = `${(num / totalStages) * 100}%`;
  stageCounter.textContent = `Stage ${num} / ${totalStages}`;
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (num === 8) {
    fireworksActive = true;
    launchBurst(6);
  } else {
    fireworksActive = false;
  }
}

document.querySelectorAll('.next-btn').forEach(btn => {
  btn.addEventListener('click', () => goToStage(currentStage + 1));
});

document.querySelectorAll('.prev-btn').forEach(btn => {
  btn.addEventListener('click', () => goToStage(currentStage - 1));
});

document.getElementById('replay-btn').addEventListener('click', () => goToStage(1));

// ===== MUSIC TOGGLE =====
const musicBtn = document.getElementById('music-toggle');
const bgMusic = document.getElementById('bg-music');
let musicPlaying = false;

musicBtn.addEventListener('click', () => {
  if (!musicPlaying) {
    bgMusic.play().then(() => {
      musicPlaying = true;
      musicBtn.textContent = '🎵 Music: On';
    }).catch(() => {
      musicBtn.textContent = '🎵 Add music.mp3';
    });
  } else {
    bgMusic.pause();
    musicPlaying = false;
    musicBtn.textContent = '🎵 Music: Off';
  }
});

// ===== COUNTDOWN TO 2027 =====
const targetDate = new Date('January 1, 2027 00:00:00').getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const diff = targetDate - now;

  if (diff <= 0) {
    document.getElementById('countdown').innerHTML =
      '<div class="time-pill" style="min-width:220px;"><span>🎉 2027 IS HERE 🎉</span></div>';
    return;
  }

  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);

  document.getElementById('days').textContent = String(d).padStart(2, '0');
  document.getElementById('hours').textContent = String(h).padStart(2, '0');
  document.getElementById('minutes').textContent = String(m).padStart(2, '0');
  document.getElementById('seconds').textContent = String(s).padStart(2, '0');
}
setInterval(updateCountdown, 1000);
updateCountdown();

// ===== LIGHTBOX (STAGE 4) =====
function openLightbox(figure) {
  const img = figure.querySelector('img');
  const cap = figure.querySelector('figcaption');
  document.getElementById('lightbox-img').src = img.src;
  document.getElementById('lightbox-caption').textContent = cap.textContent;
  document.getElementById('lightbox').classList.add('open');
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}

// ===== ENVELOPE & TYPEWRITER LETTER (STAGE 5) =====
const letterText = `In the coming year, I want both of us to grow even more mature and patient together. I want us to be a safe space for each other—somewhere we can say whatever is in our hearts without overthinking, really listen and understand one another, and solve tough moments together instead of letting anger or silence take over.

I always pray for your health and happiness, and more than anything, I just want you to take really good care of yourself.

Thank you for being the most important part of my 2026, Bacchu. No matter how many ups and downs come our way, my love for you isn't going anywhere.

Love you loads, my bacchi! ❤️

— Your Uttu`;

let letterStarted = false;
let typeTimer = null;
const letterEl = document.getElementById('typewriter-letter');

function openEnvelope() {
  document.getElementById('envelope-wrap').classList.add('hidden');
  document.getElementById('letter-card').classList.remove('hidden');
  if (!letterStarted) {
    startTypewriter();
  }
}

function startTypewriter() {
  letterStarted = true;
  letterEl.textContent = '';
  let i = 0;
  typeTimer = setInterval(() => {
    letterEl.textContent += letterText[i];
    i++;
    if (i >= letterText.length) clearInterval(typeTimer);
  }, 22);
}

document.getElementById('skip-type-btn').addEventListener('click', () => {
  clearInterval(typeTimer);
  letterEl.textContent = letterText;
});

// ===== WISH LANTERNS (STAGE 6) =====
const wishes = [
  "Good health, peace, and endless smiles for you in 2027 🤍",
  "More patience, honesty, and calm conversations between us ✨",
  "Success in your Psychology journey & CUET prep for Prayagraj 📚",
  "More laughter, fewer misunderstandings, and zero blocking 😅",
  "That we walk into every new year holding each other's hand ❤️"
];
let lanternCount = 0;
const sky = document.getElementById('lantern-sky');
const toast = document.getElementById('wish-toast');
const countSpan = document.getElementById('lantern-count');

document.getElementById('release-lantern-btn').addEventListener('click', () => {
  const wish = wishes[lanternCount % wishes.length];
  lanternCount = Math.min(lanternCount + 1, 5);
  countSpan.textContent = lanternCount;
  toast.textContent = wish;

  const lantern = document.createElement('div');
  lantern.className = 'lantern';
  lantern.style.left = `${10 + Math.random() * 80}%`;
  sky.appendChild(lantern);
  setTimeout(() => lantern.remove(), 7000);
});

// ===== PROMISE VAULT (STAGE 7) =====
function togglePromise(el) {
  el.classList.toggle('sealed');
  const check = el.querySelector('.check');
  check.textContent = el.classList.contains('sealed') ? '✓' : '○';

  const sealedCount = document.querySelectorAll('.promise-item.sealed').length;
  const statusEl = document.getElementById('seal-status');
  const finaleBtn = document.getElementById('finale-btn');

  if (sealedCount === 4) {
    statusEl.textContent = 'All 4 Promises Sealed for 2027 ❤️';
    finaleBtn.style.boxShadow = '0 0 36px rgba(255, 190, 85, 0.85)';
  } else {
    statusEl.textContent = `${sealedCount} / 4 promises sealed ✨`;
  }
}

// ===== CANVAS STARFIELD + FIREWORKS =====
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let w, h;
let stars = [];
let particles = [];
let fireworksActive = false;

function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
  stars = Array.from({ length: 110 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 1.6 + 0.4,
    alpha: Math.random(),
    speed: Math.random() * 0.015 + 0.005
  }));
}
window.addEventListener('resize', resize);
resize();

function createFirework(x, y) {
  const colors = ['#f5d08a', '#ff7aa2', '#ffffff', '#ffd166', '#c77dff'];
  const color = colors[Math.floor(Math.random() * colors.length)];
  for (let i = 0; i < 48; i++) {
    const angle = (Math.PI * 2 * i) / 48;
    const speed = Math.random() * 4.5 + 1.5;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      color,
      size: Math.random() * 2.5 + 1
    });
  }
}

function launchBurst(count = 3) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      createFirework(w * (0.18 + Math.random() * 0.64), h * (0.15 + Math.random() * 0.4));
    }, i * 350);
  }
}

document.getElementById('more-fireworks-btn').addEventListener('click', () => launchBurst(6));

function animate() {
  ctx.fillStyle = 'rgba(7, 5, 15, 0.22)';
  ctx.fillRect(0, 0, w, h);

  for (const s of stars) {
    s.alpha += s.speed;
    const a = 0.25 + Math.abs(Math.sin(s.alpha)) * 0.7;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 244, 214, ${a})`;
    ctx.fill();
  }

  if (fireworksActive && Math.random() < 0.04) {
    createFirework(w * (0.15 + Math.random() * 0.7), h * (0.12 + Math.random() * 0.45));
  }

  particles = particles.filter(p => p.alpha > 0.02);
  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.045;
    p.alpha -= 0.014;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.globalAlpha = p.alpha;
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  requestAnimationFrame(animate);
}
animate();