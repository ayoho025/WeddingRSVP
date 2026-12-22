// ===== Starry Sky Generator =====
(function createStars() {
  const container = document.getElementById('stars-container');
  if (!container) return;

  const starCount = window.innerWidth < 600 ? 80 : 140;

  for (let i = 0; i < starCount; i++) {
    const star = document.createElement('div');
    star.classList.add('star');

    const size = Math.random() * 2.2 + 0.6;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const duration = Math.random() * 4 + 2.5;
    const delay = Math.random() * 5;
    const opacityMin = Math.random() * 0.3 + 0.1;
    const opacityMax = Math.random() * 0.5 + 0.5;

    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${x}%`;
    star.style.top = `${y}%`;
    star.style.setProperty('--duration', `${duration}s`);
    star.style.setProperty('--opacity-min', opacityMin);
    star.style.setProperty('--opacity-max', opacityMax);
    star.style.animationDelay = `${delay}s`;

    // Occasional larger glowing stars
    if (Math.random() > 0.88) {
      star.classList.add('glow');
      star.style.width = `${size + 1.5}px`;
      star.style.height = `${size + 1.5}px`;
    }

    container.appendChild(star);
  }
})();

// ===== Header scroll effect =====
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// ===== Mobile menu (basic) =====
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.style.display === 'flex';
    navLinks.style.display = isOpen ? 'none' : 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '100%';
    navLinks.style.right = '1.5rem';
    navLinks.style.background = 'rgba(6, 14, 28, 0.95)';
    navLinks.style.padding = '1.25rem';
    navLinks.style.borderRadius = '12px';
    navLinks.style.border = '1px solid rgba(200, 208, 224, 0.15)';
    navLinks.style.gap = '1rem';
  });

  // Close on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 700) {
        navLinks.style.display = 'none';
      }
    });
  });
}

// ===== RSVP Form Handling =====
const form = document.getElementById('rsvp-form');
const successMessage = document.getElementById('form-success');

if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Basic validation
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const attending = form.querySelector('input[name="attending"]:checked');

    if (!name || !email || !attending) {
      alert('Please fill in all required fields.');
      return;
    }

    // Collect data
    const data = {
      name,
      email,
      attending: attending.value,
      guests: form.guests.value,
      meal: form.meal.value,
      song: form.song.value,
      message: form.message.value,
      submittedAt: new Date().toISOString()
    };

    // For now: log to console + show success
    // Later: send to Formspree, Supabase, or your backend
    console.log('RSVP submitted:', data);

    // Optional: store in localStorage for demo dashboard
    const existing = JSON.parse(localStorage.getItem('rsvpResponses') || '[]');
    existing.push(data);
    localStorage.setItem('rsvpResponses', JSON.stringify(existing));

    // Show success
    form.classList.add('hidden');
    form.style.display = 'none';
    successMessage.classList.remove('hidden');

    // Scroll to success
    successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

// ===== Smooth active nav highlighting (simple) =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 120;

  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollY >= top && scrollY < top + height) {
      document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
});
