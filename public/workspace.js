import { read, save, download } from './device.js';
const links = [...document.querySelectorAll('[data-letter-link]')],
  panels = [...document.querySelectorAll('[data-letter]')];
let index = 0;
const prev = document.getElementById('letter-prev'),
  next = document.getElementById('letter-next');
function select(i) {
  index = Math.max(0, Math.min(panels.length - 1, i));
  panels.forEach((p, j) => (p.hidden = j !== index));
  links.forEach((a, j) =>
    a.setAttribute('aria-current', j === index ? 'page' : 'false'),
  );
  prev.disabled = index === panels.length - 1;
  next.disabled = index === 0;
}
links.forEach((a, i) =>
  a.addEventListener('click', (e) => {
    e.preventDefault();
    select(i);
  }),
);
prev.addEventListener('click', () => select(index + 1));
next.addEventListener('click', () => select(index - 1));
document
  .getElementById('letter-print')
  .addEventListener('click', () => window.print());
document.addEventListener('keydown', (e) => {
  if (e.target.closest('input,textarea,select,button,a')) return;
  if (e.key === 'ArrowLeft') {
    e.preventDefault();
    select(index + 1);
  }
  if (e.key === 'ArrowRight') {
    e.preventDefault();
    select(index - 1);
  }
});
select(0);
