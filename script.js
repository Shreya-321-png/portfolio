// 1. Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// 2. Mobile menu
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', e => {
  if (e.target.tagName === 'A') { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', false); }
});

// 3. Typing effect in the hero
const roles = ['responsive websites', 'clean user interfaces', 'JavaScript projects'];
const typed = document.getElementById('typed');
let r = 0, c = 0, deleting = false;
function type() {
  const word = roles[r];
  typed.textContent = word.slice(0, c);
  if (!deleting && c === word.length) { deleting = true; return setTimeout(type, 1400); }
  if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; }
  c += deleting ? -1 : 1;
  setTimeout(type, deleting ? 40 : 80);
}
type();

// 4. Reveal sections and animate skill bars on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    entry.target.querySelectorAll('.skill').forEach(s => {
      s.querySelector('i').style.width = s.dataset.level + '%';
    });
    io.unobserve(entry.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// 5. Highlight the current section in the nav
const links = document.querySelectorAll('.nav a');
const spy = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section').forEach(s => spy.observe(s));

// 6. Project filter
const chips = document.querySelectorAll('.chip');
const projects = document.querySelectorAll('.project');
chips.forEach(chip => chip.addEventListener('click', () => {
  chips.forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  projects.forEach(p => p.classList.toggle('hide', chip.dataset.filter !== 'all' && p.dataset.cat !== chip.dataset.filter));
}));

// 7. Form validation
const form = document.getElementById('contact-form');
const status = form.querySelector('.form-status');
const rules = {
  name: v => v.trim().length >= 2 || 'Enter your name (at least 2 characters).',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email address, like name@example.com.',
  message: v => v.trim().length >= 10 || 'Write a message of at least 10 characters.'
};
function check(field) {
  const result = rules[field.name](field.value);
  const err = form.querySelector(`[data-for="${field.name}"]`);
  err.textContent = result === true ? '' : result;
  field.classList.toggle('invalid', result !== true);
  field.setAttribute('aria-invalid', result !== true);
  return result === true;
}
form.querySelectorAll('input, textarea').forEach(f => f.addEventListener('blur', () => check(f)));
form.addEventListener('submit', e => {
  e.preventDefault();
  const valid = [...form.querySelectorAll('input, textarea')].map(check).every(Boolean);
  if (!valid) { status.textContent = ''; return; }
  // Demo only: connect to Formspree/EmailJS here to actually send the message.
  status.textContent = 'Message sent. Thanks for reaching out.';
  form.reset();
});