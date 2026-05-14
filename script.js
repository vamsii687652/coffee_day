/* ===========================
   ONE COFFEE DAY — SCRIPTS
=========================== */

// ---- Navbar scroll effect ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ---- Hamburger menu ----
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav__links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
document.querySelectorAll('.nav__links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ---- Reveal on scroll ----
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal, .menu-card, .event-card, .stat, .gallery-tile').forEach(el => {
  revealObserver.observe(el);
});

// ---- Staggered animation for cards ----
document.querySelectorAll('.menu-card').forEach((card, i) => {
  card.style.animationDelay = `${i * 80}ms`;
});

// ---- Hero reveal on load ----
window.addEventListener('load', () => {
  const heroItems = document.querySelectorAll('.hero .reveal');
  heroItems.forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 200 + i * 150);
  });
});

// ---- Menu card order button ----
document.querySelectorAll('.menu-card__order').forEach(btn => {
  btn.addEventListener('click', function () {
    const card = this.closest('.menu-card');
    const name = card.querySelector('h3').textContent;
    const original = this.textContent;
    this.textContent = '✓ Added!';
    this.style.background = 'var(--gold)';
    this.style.color = 'var(--espresso)';
    setTimeout(() => {
      this.textContent = original;
      this.style.background = '';
      this.style.color = '';
    }, 1800);
  });
});

// ---- Contact form ----
function handleSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const successMsg = document.getElementById('successMsg');
  const btn = form.querySelector('button[type="submit"]');

  btn.textContent = 'Brewing your reservation... ☕';
  btn.disabled = true;

  setTimeout(() => {
    form.style.display = 'none';
    successMsg.style.display = 'block';
  }, 1200);
}

// ---- Gallery tiles hover parallax ----
document.querySelectorAll('.gallery-tile').forEach(tile => {
  tile.addEventListener('mousemove', (e) => {
    const rect = tile.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
    tile.style.transform = `scale(1.03) rotateX(${-y}deg) rotateY(${x}deg)`;
  });
  tile.addEventListener('mouseleave', () => {
    tile.style.transform = '';
  });
});

// ---- Smooth active nav link highlight ----
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav__links a[href^="#"]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav__links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// ---- Bean animation random scatter ----
document.querySelectorAll('.about__beans span').forEach(bean => {
  bean.style.animationDelay = `${Math.random() * 3}s`;
  bean.style.fontSize = `${1 + Math.random()}rem`;
  bean.style.opacity = `${0.5 + Math.random() * 0.5}`;
});

// ---- Event card entrance ----
const eventObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateX(0)';
      }, i * 120);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.event-card').forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateX(-20px)';
  card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  eventObserver.observe(card);
});

// ---- Add active nav link style ----
const style = document.createElement('style');
style.textContent = `.nav__links a.active { color: var(--accent) !important; }`;
document.head.appendChild(style);

// ---- Console welcome ----
console.log('%c☕ One Coffee Day', 'color:#c8973a;font-size:1.5rem;font-weight:bold;');
console.log('%cHappy brewing! ☕', 'color:#d4a96a;font-size:1rem;');
