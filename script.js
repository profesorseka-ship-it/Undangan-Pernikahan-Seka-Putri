// ============ BUKA UNDANGAN ============
const openBtn = document.getElementById('openBtn');
const cover = document.getElementById('cover');
const mainContent = document.getElementById('mainContent');
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');

openBtn.addEventListener('click', () => {
  cover.classList.add('opened');
  setTimeout(() => {
    cover.style.display = 'none';
    mainContent.classList.remove('hidden');
    window.scrollTo({ top: 0 });
  }, 700);

  // Coba putar musik otomatis saat undangan dibuka
  bgMusic.play().then(() => {
    musicToggle.classList.add('playing');
  }).catch(() => {
    // Browser mungkin memblokir autoplay, biarkan user klik tombol musik
  });
});

// ============ TOGGLE MUSIK ============
musicToggle.addEventListener('click', () => {
  if (bgMusic.paused) {
    bgMusic.play();
    musicToggle.classList.add('playing');
  } else {
    bgMusic.pause();
    musicToggle.classList.remove('playing');
  }
});

// ============ COUNTDOWN TIMER ============
// Ganti tanggal ini sesuai tanggal acara kamu
const eventDate = new Date('2027-01-04T09:00:00').getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = eventDate - now;

  if (distance < 0) {
    document.getElementById('countdown').innerHTML = '<p>Acara telah berlangsung 🎉</p>';
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const secs = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById('cd-days').textContent = String(days).padStart(2, '0');
  document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('cd-mins').textContent = String(mins).padStart(2, '0');
  document.getElementById('cd-secs').textContent = String(secs).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ============ RSVP + UCAPAN (localStorage) ============
// Catatan: localStorage hanya tersimpan di browser masing-masing tamu.
// Untuk menampung ucapan dari SEMUA tamu di satu tempat, hubungkan form ini
// ke Google Apps Script / Firebase / backend sederhana lainnya.

const rsvpForm = document.getElementById('rsvpForm');
const rsvpNote = document.getElementById('rsvpNote');
const wishList = document.getElementById('wishList');

function loadWishes() {
  const wishes = JSON.parse(localStorage.getItem('wishes') || '[]');
  if (wishes.length === 0) {
    wishList.innerHTML = '<p class="wish-empty">Jadilah yang pertama memberi ucapan.</p>';
    return;
  }
  wishList.innerHTML = wishes
    .slice()
    .reverse()
    .map(w => `
      <div class="wish-item">
        <strong>${escapeHtml(w.name)}</strong> — ${w.status === 'hadir' ? 'Hadir' : 'Belum bisa hadir'}
        <p>${escapeHtml(w.message)}</p>
      </div>
    `).join('');
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

rsvpForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('guestName').value.trim();
  const status = document.getElementById('guestStatus').value;
  const message = document.getElementById('guestMessage').value.trim();

  if (!name || !status) return;

  const wishes = JSON.parse(localStorage.getItem('wishes') || '[]');
  wishes.push({ name, status, message: message || '(tidak ada pesan)' });
  localStorage.setItem('wishes', JSON.stringify(wishes));

  rsvpForm.reset();
  rsvpNote.textContent = 'Terima kasih! Konfirmasi kamu sudah tersimpan.';
  loadWishes();
});

loadWishes();

// ============ SMOOTH SCROLL (opsional untuk menu jika ditambahkan) ============
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
