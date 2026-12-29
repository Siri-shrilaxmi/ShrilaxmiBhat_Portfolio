
const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');

// Mobile navigation toggle
if (toggle && links) {
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');

    toggle.setAttribute('aria-expanded', open);
  });

  // Close navigation after selecting a link
  links.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      links.classList.remove('open');

      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Automatically update copyright year
const year = document.getElementById('year');

if (year) {
  year.textContent = new Date().getFullYear();
}
