/* ============================================
   PORTFOLIO – ELECTRONICS ENGINEER
   script.js
   ============================================ */


/* ──────────────────────────────────────────
   1. CIRCUIT BOARD BACKGROUND (Canvas)
   Draws a randomized circuit-trace pattern
   on a fixed background canvas element.
────────────────────────────────────────── */

const canvas = document.getElementById('circuit-bg');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  drawCircuit();
}

function drawCircuit() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = '#00e5ff';
  ctx.lineWidth = 0.8;

  const gridSize = 60;
  const cols = Math.ceil(canvas.width / gridSize) + 1;
  const rows = Math.ceil(canvas.height / gridSize) + 1;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {

      // Skip some cells randomly to create sparse pattern
      if (Math.random() > 0.65) continue;

      const x = c * gridSize;
      const y = r * gridSize;

      // Pick a random direction: right, down, left, up
      const dir = Math.floor(Math.random() * 4);
      const len = gridSize * (Math.random() > 0.5 ? 1 : 0.5);

      ctx.beginPath();
      ctx.moveTo(x, y);

      if (dir === 0) ctx.lineTo(x + len, y);       // right
      else if (dir === 1) ctx.lineTo(x, y + len);  // down
      else if (dir === 2) ctx.lineTo(x - len, y);  // left
      else ctx.lineTo(x, y - len);                 // up

      ctx.stroke();

      // Draw solder-point nodes at some intersections
      if (Math.random() > 0.7) {
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#00e5ff';
        ctx.fill();
      }
    }
  }
}

// Redraw on window resize
window.addEventListener('resize', resizeCanvas);

// Initial draw
resizeCanvas();


/* ──────────────────────────────────────────
   2. SCROLL REVEAL ANIMATION
   Uses IntersectionObserver to fade-in
   cards and links as they enter the viewport.
────────────────────────────────────────── */

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  },
  { threshold: 0.1 }
);

// Apply initial hidden state and observe elements
const revealElements = document.querySelectorAll(
  '.skill-card, .project-card, .contact-link'
);

revealElements.forEach((el) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease, border-color 0.3s';
  revealObserver.observe(el);
});


/* ──────────────────────────────────────────
   3. CONTACT FORM – SEND MESSAGE
   Shows a confirmation alert when the user
   clicks the Send Message button.
   Replace with a real backend / Formspree
   endpoint to make this functional.
────────────────────────────────────────── */

function showMessage() {
  const name = document.querySelector('.contact-form input[type="text"]').value.trim();
  const email = document.querySelector('.contact-form input[type="email"]').value.trim();
  const message = document.querySelector('.contact-form textarea').value.trim();

  // Basic validation
  if (!name || !email || !message) {
    alert('Please fill in all fields before sending.');
    return;
  }

  // Success feedback (replace with actual API call)
  alert(`Thanks ${name}! Your message has been received.\nI'll get back to you at ${email} soon. ⚡`);

  // Clear form
  document.querySelector('.contact-form input[type="text"]').value = '';
  document.querySelector('.contact-form input[type="email"]').value = '';
  document.querySelector('.contact-form textarea').value = '';
}


/* ──────────────────────────────────────────
   4. ACTIVE NAV LINK HIGHLIGHT
   Highlights the current section's nav link
   as the user scrolls through the page.
────────────────────────────────────────── */

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a');

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Remove active from all links
        navLinks.forEach(link => link.style.color = '');

        // Highlight matching link
        const activeLink = document.querySelector(`nav a[href="#${entry.target.id}"]`);
        if (activeLink) activeLink.style.color = '#00e5ff';
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach((sec) => navObserver.observe(sec));