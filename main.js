const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Slide sections in from the left, the right or below
const slide = (selector, name) =>
  document.querySelectorAll(selector).forEach((el) => el.classList.add(name));
slide('.hero > div, .job > div:nth-child(odd), .p:nth-of-type(odd) > :first-child, .p:nth-of-type(even) > :last-child, .end .in > div', 'L');
slide('.hero > img, .job > :nth-child(even), .p:nth-of-type(odd) > :last-child, .p:nth-of-type(even) > :first-child, .end ul', 'Rt');
slide('.g li, .sk, .c li', 'U');

const seen = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add('see');
    seen.unobserve(entry.target);
  }
}, { threshold: 0.12 });
document.querySelectorAll('.L, .Rt, .U').forEach((el) => seen.observe(el));

// Typed headline
const role = document.getElementById('role');
const lines = [
  'Full-Stack Developer',
  'React and Next.js',
  'Node.js, Express.js and MongoDB',
  'Mendix business systems',
];
if (!calm) {
  const box = role.parentElement;
  box.setAttribute('aria-label', role.textContent);
  role.setAttribute('aria-hidden', 'true');
  box.setAttribute('role', 'img');
  box.classList.add('ty');
  let line = 0;
  let size = 0;
  let step = 1;
  const type = () => {
    size += step;
    role.textContent = lines[line].slice(0, size);
    let wait = step > 0 ? 55 : 28;
    if (step > 0 && size === lines[line].length) {
      step = -1;
      wait = 2000;
    } else if (step < 0 && size === 0) {
      step = 1;
      line = (line + 1) % lines.length;
      wait = 300;
    }
    setTimeout(type, wait);
  };
  type();
}

// Project filter
const buttons = document.querySelectorAll('.fl button');
const cards = document.querySelectorAll('.g li');
buttons.forEach((button) => button.addEventListener('click', () => {
  buttons.forEach((b) => b.setAttribute('aria-pressed', b === button));
  cards.forEach((card) => {
    card.hidden = button.dataset.f !== 'all' && card.dataset.k !== button.dataset.f;
    card.classList.add('see');
    card.classList.remove('in2');
    void card.offsetWidth;
    card.classList.add('in2');
  });
}));

// Back to top
const up = document.querySelector('.up');
addEventListener('scroll', () => up.classList.toggle('on', scrollY > 700), { passive: true });
