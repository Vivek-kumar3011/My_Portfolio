/* ════════════════════════════════════════
   VIVEK KUMAR PORTFOLIO — script.js
   ════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─────────────────────────────
     CUSTOM CURSOR
  ───────────────────────────── */
  const cursor    = document.getElementById('cursor');
  const ring      = document.getElementById('cursorRing');
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.left = mx - 5 + 'px';
    cursor.style.top  = my - 5 + 'px';
  });

  function lerpCursor() {
    rx += (mx - rx) * 0.10;
    ry += (my - ry) * 0.10;
    ring.style.left = rx - 17 + 'px';
    ring.style.top  = ry - 17 + 'px';
    requestAnimationFrame(lerpCursor);
  }
  lerpCursor();

  document.addEventListener('mousedown', () => {
    cursor.classList.add('clicked');
    ring.classList.add('clicked');
  });
  document.addEventListener('mouseup', () => {
    cursor.classList.remove('clicked');
    ring.classList.remove('clicked');
  });

  const hoverables = document.querySelectorAll('a, button, .skill-tag, .project-card, .ach-card, .stat-card, .btn');
  hoverables.forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovering'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovering'));
  });


  /* ─────────────────────────────
     STARFIELD CANVAS
  ───────────────────────────── */
  const canvas = document.getElementById('stars-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H, stars = [];

  function resizeCanvas() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function makeStars() {
    stars = [];
    const count = Math.floor((W * H) / 8000);
    for (let i = 0; i < count; i++) {
      stars.push({
        x:     Math.random() * W,
        y:     Math.random() * H,
        r:     Math.random() * 1.1 + 0.15,
        o:     Math.random() * 0.55 + 0.08,
        speed: Math.random() * 0.12 + 0.015,
        hue:   Math.random() > 0.85 ? 'rgba(255,184,0,' : 'rgba(0,255,224,'
      });
    }
  }

  function drawStars() {
    ctx.clearRect(0, 0, W, H);
    stars.forEach(s => {
      s.y += s.speed;
      if (s.y > H) { s.y = 0; s.x = Math.random() * W; }
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.hue + s.o + ')';
      ctx.fill();
    });
    requestAnimationFrame(drawStars);
  }

  resizeCanvas(); makeStars(); drawStars();
  window.addEventListener('resize', () => { resizeCanvas(); makeStars(); });


  /* ─────────────────────────────
     TYPEWRITER EFFECT
  ───────────────────────────── */
  const phrases = [
    'Building ML pipelines with PyTorch & TensorFlow.',
    'Architecting full-stack apps with React & FastAPI.',
    'Solving DSA problems — 225+ and counting.',
    'Open to SDE / ML Internship opportunities.',
    'Competitive programmer | Hackathon finalist.'
  ];
  let pi = 0, ci = 0, deleting = false;
  const typedEl = document.getElementById('typed-text');

  function type() {
    const phrase = phrases[pi];
    if (!deleting) {
      typedEl.textContent = phrase.slice(0, ++ci);
      if (ci === phrase.length) {
        deleting = true;
        setTimeout(type, 2000);
        return;
      }
    } else {
      typedEl.textContent = phrase.slice(0, --ci);
      if (ci === 0) {
        deleting = false;
        pi = (pi + 1) % phrases.length;
      }
    }
    setTimeout(type, deleting ? 28 : 58);
  }
  setTimeout(type, 1600);


  /* ─────────────────────────────
     SCROLL REVEAL (IntersectionObserver)
  ───────────────────────────── */
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revealObserver.unobserve(e.target); // fire once
      }
    });
  }, { threshold: 0.10 });
  reveals.forEach(el => revealObserver.observe(el));


  /* ─────────────────────────────
     NAVBAR SCROLL STYLE + ACTIVE LINK
  ───────────────────────────── */
  const navbar    = document.getElementById('navbar');
  const navLinks  = document.querySelectorAll('.nav-links a');
  const sections  = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    // sticky style
    if (window.scrollY > 60) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');

    // active link highlight
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 140) current = sec.id;
    });
    navLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  });


  /* ─────────────────────────────
     HAMBURGER MENU (mobile)
  ───────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const navMenu   = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });
  navMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navMenu.classList.remove('open'));
  });


  /* ─────────────────────────────
     COUNTER ANIMATION (About stats)
  ───────────────────────────── */
  const statNums = document.querySelectorAll('.stat-num[data-count]');

  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el     = e.target;
      const target = parseInt(el.dataset.count);
      const dur    = 1600;
      const step   = 16;
      const inc    = target / (dur / step);
      let current  = 0;

      const timer = setInterval(() => {
        current += inc;
        if (current >= target) {
          el.textContent = target >= 1000
            ? (target / 1000).toFixed(0) + 'K'
            : target;
          clearInterval(timer);
        } else {
          el.textContent = target >= 1000
            ? (current / 1000).toFixed(1) + 'K'
            : Math.floor(current);
        }
      }, step);

      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => counterObserver.observe(el));


  /* ─────────────────────────────
     GANTT CHART ANIMATION
  ───────────────────────────── */
  const processes = [
    { label: 'P1', width: 28, color: '#00ffe0', delay: 0 },
    { label: 'P2', width: 55, color: '#ff4d8d', delay: 0.22 },
    { label: 'P3', width: 18, color: '#ffb800', delay: 0.44 },
    { label: 'P4', width: 70, color: '#6c8cff', delay: 0.66 },
    { label: 'P5', width: 38, color: '#a78bfa', delay: 0.88 },
  ];

  const ganttEl = document.getElementById('gantt-anim');
  if (ganttEl) {
    processes.forEach(p => {
      const row = document.createElement('div');
      row.className = 'gantt-row';
      row.innerHTML = `
        <span class="gantt-proc">${p.label}</span>
        <div class="gantt-bar-wrap">
          <div class="gantt-bar" style="
            width:${p.width}%;
            background: linear-gradient(90deg, ${p.color}, ${p.color}99);
            animation-delay:${p.delay}s;
          "></div>
        </div>`;
      ganttEl.appendChild(row);
    });
  }

  // Cycle gantt metrics
  const metricSets = [
    { cpu: '87%', tat: '14ms', wt: '6ms' },
    { cpu: '91%', tat: '11ms', wt: '4ms' },
    { cpu: '79%', tat: '18ms', wt: '9ms' },
    { cpu: '95%', tat: '8ms',  wt: '2ms' },
  ];
  let mi = 0;
  const gmCpu = document.getElementById('gm-cpu');
  const gmTat = document.getElementById('gm-tat');
  const gmWt  = document.getElementById('gm-wt');

  setInterval(() => {
    mi = (mi + 1) % metricSets.length;
    if (gmCpu) gmCpu.textContent = metricSets[mi].cpu;
    if (gmTat) gmTat.textContent = metricSets[mi].tat;
    if (gmWt)  gmWt.textContent  = metricSets[mi].wt;
  }, 2400);


  /* ─────────────────────────────
     NLP BARS — animate on scroll
  ───────────────────────────── */
  const nlpVisual = document.getElementById('nlp-visual');
  if (nlpVisual) {
    const nlpObserver = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const bars = nlpVisual.querySelectorAll('.nlp-bar');
        bars.forEach(bar => {
          const w = bar.getAttribute('data-w') || bar.style.width;
          bar.style.width = w + '%';
        });
        nlpObserver.unobserve(nlpVisual);
      });
    }, { threshold: 0.3 });
    nlpObserver.observe(nlpVisual);

    // Reset widths to 0 for animation
    nlpVisual.querySelectorAll('.nlp-bar').forEach(bar => {
      const w = parseFloat(bar.style.width);
      bar.setAttribute('data-w', w);
      bar.style.width = '0%';
    });
  }


  /* ─────────────────────────────
     SMART PARKING SLOT ANIMATION
  ───────────────────────────── */
  const slots = [
    {s:'A1',occ:true},{s:'A2',occ:false},{s:'A3',occ:true},{s:'A4',occ:true},{s:'A5',occ:false},
    {s:'B1',occ:false},{s:'B2',occ:true},{s:'B3',occ:false},{s:'B4',occ:true},{s:'B5',occ:false},
  ];
  const parkEl = document.getElementById('parking-anim');
  if (parkEl) {
    slots.forEach((sl, i) => {
      const d = document.createElement('div');
      d.className = `park-slot ${sl.occ ? 'occupied' : 'free'}`;
      d.style.animationDelay = i * 0.07 + 's';
      d.textContent = sl.occ ? '🚗' : 'FREE';
      parkEl.appendChild(d);
    });

    // Live toggle random slots
    setInterval(() => {
      const allSlots = parkEl.querySelectorAll('.park-slot');
      const idx = Math.floor(Math.random() * allSlots.length);
      const el  = allSlots[idx];
      const isOcc = el.classList.contains('occupied');
      el.classList.toggle('occupied', !isOcc);
      el.classList.toggle('free', isOcc);
      el.textContent = !isOcc ? '🚗' : 'FREE';
    }, 1600);
  }


  /* ─────────────────────────────
     SMOOTH ANCHOR SCROLL
  ───────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });


  /* ─────────────────────────────
     TILT EFFECT on project cards
  ───────────────────────────── */
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x    = (e.clientX - rect.left) / rect.width  - 0.5;
      const y    = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `translateY(-8px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

}); // end DOMContentLoaded
