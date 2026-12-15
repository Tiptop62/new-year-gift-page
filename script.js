// Снегопад
function createSnow() {
  const snowContainer = document.getElementById('snow');
  const count = 40;
  for (let i = 0; i < count; i++) {
    const flake = document.createElement('div');
    flake.classList.add('snowflake');
    flake.textContent = ['❄', '❅', '❆'][Math.floor(Math.random() * 3)];
    flake.style.left = Math.random() * 100 + 'vw';
    flake.style.fontSize = Math.random() * 14 + 8 + 'px';
    flake.style.animationDuration = Math.random() * 6 + 5 + 's';
    flake.style.animationDelay = Math.random() * 5 + 's';
    flake.style.opacity = Math.random() * 0.6 + 0.3;
    snowContainer.appendChild(flake);
  }
}

// Таймер до Нового года
function updateCountdown() {
  const now = new Date();
  let year = now.getFullYear();
  let newYear = new Date(year + 1, 0, 1, 0, 0, 0);
  if (now > newYear) {
    newYear = new Date(year + 2, 0, 1, 0, 0, 0);
  }
  const diff = newYear - now;
  if (diff <= 0) {
    document.getElementById('days').textContent = '00';
    document.getElementById('hours').textContent = '00';
    document.getElementById('minutes').textContent = '00';
    document.getElementById('seconds').textContent = '00';
    return;
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById('days').textContent = String(days).padStart(2, '0');
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

// Секрет
const openSecret = document.getElementById('open-secret');
const secretBlock = document.getElementById('secret-block');

openSecret.addEventListener('click', () => {
  secretBlock.classList.toggle('hidden');
  if (!secretBlock.classList.contains('hidden')) {
    secretBlock.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});

// Конфетти
function launchConfetti() {
  const colors = ['#ff5252', '#ffd54f', '#69f0ae', '#40c4ff', '#e040fb', '#ffffff'];
  for (let i = 0; i < 80; i++) {
    const conf = document.createElement('div');
    conf.classList.add('confetti');
    conf.style.left = Math.random() * 100 + 'vw';
    conf.style.top = '-10px';
    conf.style.background = colors[Math.floor(Math.random() * colors.length)];
    conf.style.animationDuration = Math.random() * 2 + 2 + 's';
    conf.style.animationDelay = Math.random() * 0.5 + 's';
    conf.style.transform = `rotate(${Math.random() * 360}deg)`;
    document.body.appendChild(conf);
    setTimeout(() => conf.remove(), 4000);
  }
}

document.getElementById('confetti-btn').addEventListener('click', launchConfetti);

// Инициализация
createSnow();
updateCountdown();
setInterval(updateCountdown, 1000);