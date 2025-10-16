function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  header.style.backgroundColor = window.scrollY > 50 ? 'rgba(0,0,0,0.9)' : 'rgba(0,0,0,0.5)';
});

document.querySelector('form').addEventListener('submit', e => {
  e.preventDefault();
  alert('Gracias por contactarnos. Te responderemos pronto.');
});
