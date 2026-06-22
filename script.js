/* =============================================
   PORTOFOLIO — script.js
   ============================================= */

// =============================================
// 1. LOADING SCREEN
// =============================================
(function () {
  const loader = document.getElementById('loader');
  // Minimum 2.5s agar animasi loading keliatan keren
  const minWait = 2500;
  const start   = Date.now();

  window.addEventListener('load', function () {
    const elapsed = Date.now() - start;
    const delay   = Math.max(0, minWait - elapsed);
    setTimeout(function () {
      loader.classList.add('hide');
      // Mulai animasi setelah loader hilang
      document.body.style.overflow = '';
      initAnimations();
    }, delay);
  });

  // Cegah scroll saat loading
  document.body.style.overflow = 'hidden';
})();

// =============================================
// 2. TYPED TEXT EFFECT
// =============================================
function initTyped() {
  // Ganti teks di sini sesuai kepribadianmu!
  const phrases = [
    'Ngoding 💻',
    'Belajar Hal Baru 🚀',
    'Desain Kreatif 🎨',
    'Problem Solving 🧠',
    'Membangun Proyek Keren ✨'
  ];
  const el = document.getElementById('typed');
  if (!el) return;

  let phraseIdx = 0;
  let charIdx   = 0;
  let deleting  = false;

  function type() {
    const current = phrases[phraseIdx];
    if (deleting) {
      el.textContent = current.substring(0, charIdx - 1);
      charIdx--;
    } else {
      el.textContent = current.substring(0, charIdx + 1);
      charIdx++;
    }

    let speed = deleting ? 50 : 95;

    if (!deleting && charIdx === current.length) {
      // Pause setelah selesai mengetik
      speed = 1800;
      deleting = true;
    } else if (deleting && charIdx === 0) {
      deleting  = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      speed = 400;
    }

    setTimeout(type, speed);
  }

  type();
}

// =============================================
// 3. NAVBAR — scroll effect & active link
// =============================================
function initNavbar() {
  const navbar  = document.getElementById('navbar');
  const btt     = document.getElementById('backToTop');
  const links   = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.querySelector('.nav-links');

  // Scroll effects
  window.addEventListener('scroll', function () {
    const scrollY = window.scrollY;

    // Navbar style
    if (scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Back to top button
    if (scrollY > 400) {
      btt.classList.add('show');
    } else {
      btt.classList.remove('show');
    }

    // Active nav link
    let current = '';
    sections.forEach(function (sec) {
      const top = sec.offsetTop - 120;
      if (scrollY >= top) {
        current = sec.getAttribute('id');
      }
    });
    links.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });

  // Back to top
  btt.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Hamburger menu
  hamburger.addEventListener('click', function () {
    navLinks.classList.toggle('open');
  });

  // Tutup menu saat klik link
  links.forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
    });
  });
}

// =============================================
// 4. SCROLL REVEAL
// =============================================
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const el    = entry.target;
          const delay = el.dataset.delay || 0;
          setTimeout(function () {
            el.classList.add('visible');
          }, parseInt(delay));
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  els.forEach(function (el) { observer.observe(el); });
}

// =============================================
// 5. SKILL BARS ANIMATION
// =============================================
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar');

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const bar   = entry.target;
          const level = bar.dataset.level || 0;
          setTimeout(function () {
            bar.style.width = level + '%';
          }, 200);
          observer.unobserve(bar);
        }
      });
    },
    { threshold: 0.5 }
  );

  bars.forEach(function (bar) { observer.observe(bar); });
}

// =============================================
// 6. PROYEK FILTER
// =============================================
function initProyekFilter() {
  const btns  = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.proyek-card');

  btns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      // Update active button
      btns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      cards.forEach(function (card) {
        if (filter === 'all' || card.dataset.category === filter) {
          card.classList.remove('hidden');
          // Re-trigger reveal animation
          card.style.opacity = '0';
          card.style.transform = 'translateY(30px)';
          setTimeout(function () {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

// =============================================
// 7. KONTAK FORM
// =============================================
function initForm() {
  const form = document.getElementById('kontakForm');
  const note = document.getElementById('formNote');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const nama  = document.getElementById('nama').value.trim();
    const email = document.getElementById('email').value.trim();
    const pesan = document.getElementById('pesan').value.trim();

    if (!nama || !email || !pesan) {
      note.textContent = '⚠️ Semua kolom harus diisi!';
      note.style.color = '#e53935';
      return;
    }

    // Simulasi kirim (tanpa backend)
    // Untuk menghubungkan ke email asli, kamu bisa pakai layanan seperti FormSpree atau EmailJS
    note.textContent = '✈️ Pesan terkirim! Terima kasih, ' + nama + '!';
    note.style.color = '#1565C0';
    form.reset();

    setTimeout(function () { note.textContent = ''; }, 5000);
  });
}

// =============================================
// 8. SMOOTH SCROLL UNTUK ANCHOR LINKS
// =============================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const offset = 80; // tinggi navbar
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });
}

// =============================================
// 9. PROPELLER ANIMATION (SVG)
// =============================================
function initPropellers() {
  const propellers = document.querySelectorAll('.propeller');
  propellers.forEach(function (el) {
    let angle = 0;
    function rotate() {
      angle += 20;
      // CSS animation sudah menangani ini via keyframe `spin`
    }
    // Sudah dihandle CSS, tapi bisa ditambah logic JS di sini
  });
}

// =============================================
// 10. PARALLAX RINGAN PADA HERO CLOUDS
// =============================================
function initParallax() {
  const clouds = document.querySelectorAll('.hero .cloud');
  if (!clouds.length) return;

  window.addEventListener('scroll', function () {
    const scrollY = window.scrollY;
    clouds.forEach(function (cloud, i) {
      const speed = 0.08 + i * 0.03;
      cloud.style.transform = 'translateY(' + (scrollY * speed) + 'px)';
    });
  });
}

// =============================================
// 11. NAVBAR ACTIVE SECTION HIGHLIGHT
// =============================================
function highlightNavOnLoad() {
  const links = document.querySelectorAll('.nav-links a');
  links.forEach(function (link) {
    if (link.getAttribute('href') === '#profil') {
      link.classList.add('active');
    }
  });
}

// =============================================
// INIT — Jalankan setelah loader selesai
// =============================================
function initAnimations() {
  initTyped();
  initNavbar();
  initScrollReveal();
  initSkillBars();
  initProyekFilter();
  initForm();
  initSmoothScroll();
  initParallax();
  highlightNavOnLoad();
}

// Inisiasi beberapa fungsi non-visual lebih awal (tidak perlu tunggu loader)
document.addEventListener('DOMContentLoaded', function () {
  // Jalankan navbar supaya gak hilang kalau user scroll cepat
  initNavbar();
  initSmoothScroll();
  initProyekFilter();
  initForm();
});
