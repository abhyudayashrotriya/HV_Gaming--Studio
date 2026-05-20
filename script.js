
const cursor = document.getElementById('customCursor');
const interactiveSelectors = 'a, button, .mini-btn, .nav-toggle, input, textarea';

window.addEventListener('mousemove', (event) => {
  cursor.style.left = `${event.clientX}px`;
  cursor.style.top = `${event.clientY}px`;
});

function toggleCursorHover(state) {
  cursor.classList.toggle('hover-active', state);
}

document.querySelectorAll(interactiveSelectors).forEach((element) => {
  element.addEventListener('mouseenter', () => toggleCursorHover(true));
  element.addEventListener('mouseleave', () => toggleCursorHover(false));
});

const heroSystem = document.querySelector('.hero-system');
let devilLaughPlaying = false;

function playDevilLaugh() {
  if (devilLaughPlaying) return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;

  const audioCtx = new AudioCtx();
  const now = audioCtx.currentTime;
  devilLaughPlaying = true;

  const osc1 = audioCtx.createOscillator();
  const osc2 = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  const filter = audioCtx.createBiquadFilter();
  const lfo = audioCtx.createOscillator();
  const lfoGain = audioCtx.createGain();

  osc1.type = 'square';
  osc2.type = 'sawtooth';
  osc1.frequency.setValueAtTime(180, now);
  osc2.frequency.setValueAtTime(260, now);
  osc1.frequency.exponentialRampToValueAtTime(70, now + 1);
  osc2.frequency.exponentialRampToValueAtTime(90, now + 1);

  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(950, now);
  filter.Q.value = 14;
  filter.frequency.exponentialRampToValueAtTime(320, now + 1);

  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.38, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 1.1);

  lfo.type = 'triangle';
  lfo.frequency.setValueAtTime(6, now);
  lfoGain.gain.setValueAtTime(0.1, now);
  lfo.connect(lfoGain);
  lfoGain.connect(gain.gain);

  osc1.connect(filter);
  osc2.connect(filter);
  filter.connect(gain);
  gain.connect(audioCtx.destination);

  osc1.start(now);
  osc2.start(now);
  lfo.start(now);
  osc1.stop(now + 1.1);
  osc2.stop(now + 1.1);
  lfo.stop(now + 1.1);

  setTimeout(() => {
    devilLaughPlaying = false;
    if (audioCtx.state !== 'closed') audioCtx.close();
  }, 1200);
}

if (heroSystem) {
  heroSystem.addEventListener('mouseenter', () => {
    playDevilLaugh();
    heroSystem.classList.add('hero-alert-hover');
  });
  heroSystem.addEventListener('mouseleave', () => {
    heroSystem.classList.remove('hero-alert-hover');
  });
}

const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  navToggle.classList.toggle('open');
});

const headline = document.querySelector('.hero-title');
if (headline) {
  const text = headline.textContent.trim();
  headline.textContent = '';
  text.split('').forEach((char, index) => {
    const span = document.createElement('span');
    span.textContent = char;
    span.style.animation = `letterReveal 0.8s ease forwards ${index * 0.05}s`;
    span.style.opacity = '0';
    headline.appendChild(span);
  });
}

const counters = document.querySelectorAll('.count');
const counterOptions = { root: null, threshold: 0.4 };
const counterObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const target = entry.target;
    const endValue = parseInt(target.dataset.target, 10);
    let current = 0;
    const increment = Math.max(1, Math.floor(endValue / 120));
    const updateCounter = () => {
      current += increment;
      if (current > endValue) current = endValue;
      target.textContent = current;
      if (current < endValue) requestAnimationFrame(updateCounter);
    };
    updateCounter();
    observer.unobserve(target);
  });
}, counterOptions);

counters.forEach((counter) => counterObserver.observe(counter));

const countdownTarget = new Date();
countdownTarget.setDate(countdownTarget.getDate() + 9);
countdownTarget.setHours(18, 0, 0, 0);

function updateCountdown() {
  const now = new Date();
  const diff = countdownTarget - now;
  if (diff <= 0) return;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  document.getElementById('days').textContent = String(days).padStart(2, '0');
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}
setInterval(updateCountdown, 1000);
updateCountdown();

const navLinksItems = Array.from(document.querySelectorAll('.nav-links a'));
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  document.getElementById('navbar').classList.toggle('scrolled', scrollY > 40);
  navLinksItems.forEach((link) => {
    const section = document.querySelector(link.getAttribute('href'));
    if (!section) return;
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;
    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
});

const navToggleSpan = navToggle.querySelectorAll('span');
navToggle.addEventListener('click', () => {
  if (navToggle.classList.contains('open')) {
    navToggleSpan[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    navToggleSpan[1].style.opacity = '0';
    navToggleSpan[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
  } else {
    navToggleSpan[0].style.transform = '';
    navToggleSpan[1].style.opacity = '1';
    navToggleSpan[2].style.transform = '';
  }
});

window.addEventListener('load', () => {
  document.body.classList.add('page-loaded');
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => preloader.classList.add('hide'), 450);
  }
});

const links = document.querySelectorAll('a[href^="#"]');
links.forEach((link) => {
  link.addEventListener('click', (event) => {
    if (link.getAttribute('href') === '#') return;
    event.preventDefault();
    const target = document.querySelector(link.hash);
    if (!target) return;
    window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
  });
});
