// Mobile menu toggle
const btnMobile = document.getElementById('btnMobileMenu');
const navLinks = document.getElementById('navLinks');
btnMobile.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  // accessible label
  const open = navLinks.classList.contains('open');
  btnMobile.setAttribute('aria-expanded', open ? 'true' : 'false');
});

// Fill footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Small enhancement: collapse submenu on mobile when clicking parent
document.querySelectorAll('.has-sub > a').forEach(a => {
  a.addEventListener('click', (e) => {
    if (window.innerWidth <= 900) {
      e.preventDefault();
      const parent = a.parentElement;
      parent.classList.toggle('open-sub');
      const submenu = parent.querySelector('.submenu');
      if (submenu) submenu.style.display = parent.classList.contains('open-sub') ? 'block' : 'none';
    }
  });
});

