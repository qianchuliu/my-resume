/* ============================================================
   JUDY LIU — RESUME SCRIPT
   Particles · Typing · Scroll Reveal
   ============================================================ */

(function () {
  /* ---- Particle Canvas ---- */
  const canvas = document.getElementById('particles');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let w, h;
    const PARTICLE_COUNT = 70;
    const CONNECTION_DIST = 130;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = document.documentElement.scrollHeight;
    }
    resize();
    window.addEventListener('resize', () => {
      resize();
      initParticles();
    });

    function initParticles() {
      particles = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.6 + 0.4,
        });
      }
    }
    initParticles();

    function draw() {
      ctx.clearRect(0, 0, w, h);

      // Update & draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around edges
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(26,107,90,0.22)';
        ctx.fill();
      }

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECTION_DIST) {
            const alpha = (1 - dist / CONNECTION_DIST) * 0.08;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(26,107,90,${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(draw);
    }

    // Update canvas height on scroll (in case content height changes)
    let scrollTicking = false;
    window.addEventListener('scroll', () => {
      if (!scrollTicking) {
        requestAnimationFrame(() => {
          h = canvas.height = document.documentElement.scrollHeight;
          scrollTicking = false;
        });
        scrollTicking = true;
      }
    });

    draw();
  }

  /* ---- Typing Animation ---- */
  const typingEl = document.getElementById('typing-text');
  if (typingEl) {
    const phrases = [
      'Finance Business Analyst & CPA',
      'FP&A · Reporting · Modelling',
      'Bilingual — English & 中文',
      'AI-assisted Business Workflows',
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const TYPE_SPEED = 55;
    const DELETE_SPEED = 28;
    const PAUSE_AFTER = 2200;

    function type() {
      const current = phrases[phraseIndex];

      if (!isDeleting) {
        typingEl.textContent = current.substring(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
          setTimeout(type, PAUSE_AFTER);
          isDeleting = true;
          return;
        }
        setTimeout(type, TYPE_SPEED + Math.random() * 20);
      } else {
        typingEl.textContent = current.substring(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          setTimeout(type, 350);
          return;
        }
        setTimeout(type, DELETE_SPEED);
      }
    }

    // Start after a short delay so the hero loads first
    setTimeout(type, 600);
  }

  /* ---- Scroll Reveal ---- */
  const revealEls = document.querySelectorAll(
    '.reveal-fade, .reveal-slide-up, .reveal-section'
  );

  if (revealEls.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    // Fallback for older browsers
    revealEls.forEach((el) => el.classList.add('visible'));
  }
})();
