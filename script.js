// Theme toggle (light/dark) — saves preference
const body = document.body;
const btn = document.getElementById('theme-toggle');
const saved = localStorage.getItem('theme');

if (saved === 'light') body.classList.add('light');

btn.addEventListener('click', () => {
  body.classList.toggle('light');
  localStorage.setItem('theme', body.classList.contains('light') ? 'light' : 'dark');
  btn.innerHTML = body.classList.contains('light')
    ? '<i class="fa-solid fa-moon"></i>'
    : '<i class="fa-solid fa-sun"></i>';
});

// Active year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Optional: highlight current section link on scroll (lightweight)
const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.nav-links a')];

const onScroll = () => {
  const pos = window.scrollY + 120;
  let current = sections[0].id;
  for (const s of sections) {
    const top = s.offsetTop;
    const bottom = top + s.offsetHeight;
    if (pos >= top && pos < bottom) current = s.id;
  }
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
};
document.addEventListener('scroll', onScroll, { passive: true });
onScroll();
