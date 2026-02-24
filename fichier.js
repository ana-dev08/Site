// --- NAVBAR SCROLL ---
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  // --- MENU MOBILE ---
  const hamburger = document.getElementById('hamburger');
  const navLinks   = document.getElementById('navLinks');

  function toggleMenu() {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  }

  function closeMenu() {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  }

  // --- REVEAL ON SCROLL ---
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Cascade delay par position dans le parent
        const siblings = Array.from(entry.target.parentElement.children);
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => entry.target.classList.add('visible'), idx * 120);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(el => observer.observe(el));

  // --- FORMULAIRE ---
  document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const btn     = this.querySelector('.btn-send');
    const success = document.getElementById('formSuccess');
    const orig    = btn.textContent;

    btn.textContent = 'Envoi en cours…';
    btn.disabled    = true;

    setTimeout(() => {
      this.reset();
      btn.textContent = orig;
      btn.disabled    = false;
      success.style.display = 'block';
      setTimeout(() => success.style.display = 'none', 5000);
    }, 1200);

    // ✏️ Pour vrai envoi → utilise Formspree.io (gratuit)
    // Mets action="https://formspree.io/f/TONID" sur la balise <form>
  });
