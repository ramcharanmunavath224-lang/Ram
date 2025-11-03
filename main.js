// Basic interactions: mobile nav toggle + smooth scrolling
document.addEventListener('DOMContentLoaded', function () {
  // nav toggle for mobile
  const nav = document.getElementById('site-nav');
  const toggle = document.getElementById('nav-toggle');

  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', nav.classList.contains('open'));
  });

  // smooth scrolling for internal links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        nav.classList.remove('open');
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});
