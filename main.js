new Swiper('.mainSwiper', {
  loop: true,
  autoplay: { delay: 4500, disableOnInteraction: false },
  keyboard: { enabled: true },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
});

const vid = document.getElementById('mainVid');
const playBtn  = document.getElementById('playBtn');
const muteBtn  = document.getElementById('muteBtn');
const speedLbl = document.getElementById('speedLabel');
const speeds   = [1, 1.5, 2, 0.5];
let speedIndex = 0;

function vidPlay() {
  if (vid.paused) {
    vid.play();
    playBtn.innerHTML = '<i class="bi bi-pause-fill"></i> Pausa';
  } else {
    vid.pause();
    playBtn.innerHTML = '<i class="bi bi-play-fill"></i> Play';
  }
}

function vidMute() {
  vid.muted = !vid.muted;
  muteBtn.innerHTML = vid.muted
    ? '<i class="bi bi-volume-mute-fill"></i> Unmute'
    : '<i class="bi bi-volume-up-fill"></i> So';
}

function vidFull() {
  if (vid.requestFullscreen) vid.requestFullscreen();
  else if (vid.webkitRequestFullscreen) vid.webkitRequestFullscreen();
}

function vidSpeed() {
  speedIndex = (speedIndex + 1) % speeds.length;
  vid.playbackRate = speeds[speedIndex];
  speedLbl.textContent = speeds[speedIndex] + 'x';
}

function enviar() {
  const nom   = document.getElementById('fNom').value.trim();
  const email = document.getElementById('fEmail').value.trim();
  const msg   = document.getElementById('fMsg').value.trim();

  if (!nom || !email || !msg) {
    Swal.fire({
      icon: 'warning',
      title: 'Camps buits',
      text: 'Omple el nom, email i missatge per continuar.',
      background: '#111',
      color: '#f0ece4',
      iconColor: '#c9a84c',
      confirmButtonColor: '#c9a84c',
      confirmButtonText: "D'acord",
    });
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    Swal.fire({
      icon: 'error',
      title: 'Email incorrecte',
      text: 'Introdueix una adreca de correu electronica valida.',
      background: '#111',
      color: '#f0ece4',
      iconColor: '#c0392b',
      confirmButtonColor: '#c9a84c',
    });
    return;
  }

  Swal.fire({
    icon: 'success',
    title: 'Allahu Akbar! 🦅',
    html: `Gracies <strong>${nom}</strong>, el teu missatge ha estat enviat.<br>Et respondrem a <strong>${email}</strong>.`,
    background: '#111',
    color: '#f0ece4',
    iconColor: '#c9a84c',
    confirmButtonColor: '#c9a84c',
    confirmButtonText: 'Smesh! 💪',
  }).then(() => {

    ['fNom', 'fEmail', 'fPais', 'fMsg'].forEach(id => {
      document.getElementById(id).value = '';
    });
  });
}

document.querySelector('.nav-toggle').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('open');
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('in');
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fi').forEach(el => observer.observe(el));

const sections = document.querySelectorAll('section[id], header[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.id;
    }
  });
  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === '#' + current
      ? 'var(--gold)'
      : '';
  });
}, { passive: true });
