// ============================================================
// CONFIGURATION — Customize your birthday surprise here
// ============================================================

// 1. Replace this with your custom gift URL or surprise link
const GIFT_URL = 'https://mr-codershub.github.io/cravefinity-preview/';

// 2. Target date & time in local time (YYYY-MM-DDTHH:mm:ss)
const TARGET_DATE = new Date('2026-12-25T00:00:00');

// ============================================================
// APP LOGIC
// ============================================================

const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const subtitleEl = document.getElementById('subtitle');
const unlockedBannerEl = document.getElementById('unlockedBanner');
const reopenModalBtn = document.getElementById('reopenModalBtn');
const previewBtn = document.getElementById('previewBtn');
const giftLinkEl = document.getElementById('giftLink');
const qrContainer = document.getElementById('qrcode');

const qrModalElement = document.getElementById('qrModal');
const qrModal = new bootstrap.Modal(qrModalElement);

let countdownInterval = null;
let hasTriggeredPopup = false;
let qrGenerated = false;

function pad(value) {
  return String(value).padStart(2, '0');
}

function generateQRCode() {
  if (qrGenerated) return;
  qrContainer.innerHTML = '';

  new QRCode(qrContainer, {
    text: GIFT_URL,
    width: 210,
    height: 210,
    colorDark: '#2b213a',
    colorLight: '#ffffff',
    correctLevel: QRCode.CorrectLevel.H,
  });

  giftLinkEl.href = GIFT_URL;
  qrGenerated = true;
}

function launchConfetti() {
  if (typeof confetti !== 'function') return;

  confetti({
    particleCount: 90,
    spread: 75,
    origin: { y: 0.6 },
    colors: ['#ff5e7e', '#3884b4', '#a0e7e5', '#ff9ebb', '#ffd166'],
  });

  setTimeout(() => {
    confetti({
      particleCount: 55,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.65 },
    });
    confetti({
      particleCount: 55,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.65 },
    });
  }, 250);
}

function showSurprisePopup() {
  generateQRCode();
  qrModal.show();
  launchConfetti();
}

function handleCountdownComplete() {
  clearInterval(countdownInterval);
  daysEl.textContent = '00';
  hoursEl.textContent = '00';
  minutesEl.textContent = '00';
  secondsEl.textContent = '00';

  subtitleEl.textContent = 'Happy Birthday! Your surprise is ready.';
  unlockedBannerEl.classList.remove('d-none');

  if (!hasTriggeredPopup) {
    hasTriggeredPopup = true;
    showSurprisePopup();
  }
}

function updateCountdown() {
  const now = new Date();
  const distance = TARGET_DATE.getTime() - now.getTime();

  if (distance <= 0) {
    handleCountdownComplete();
    return;
  }

  const totalSeconds = Math.floor(distance / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  daysEl.textContent = pad(days);
  hoursEl.textContent = pad(hours);
  minutesEl.textContent = pad(minutes);
  secondsEl.textContent = pad(seconds);
}

// Event listeners
reopenModalBtn.addEventListener('click', showSurprisePopup);
previewBtn.addEventListener('click', showSurprisePopup);

// Initialize
updateCountdown();
if (TARGET_DATE.getTime() > Date.now()) {
  countdownInterval = setInterval(updateCountdown, 1000);
}

// Allow ?preview=1 in URL to test the popup immediately
if (new URLSearchParams(window.location.search).get('preview') === '1') {
  showSurprisePopup();
}
