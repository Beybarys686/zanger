// Mobile menu
const burger = document.querySelector('.burger');
const menu = document.querySelector('.menu');
burger?.addEventListener('click', () => {
  const open = menu.style.display === 'block';
  menu.style.display = open ? 'none' : 'block';
  burger.setAttribute('aria-expanded', (!open).toString());
});

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id && id !== '#') {
      e.preventDefault();
      document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (window.innerWidth < 960) menu.style.display = 'none';
    }
  });
});

// Back to top
const toTop = document.querySelector('.to-top');
window.addEventListener('scroll', () => {
  if (window.scrollY > 800) toTop.classList.add('show'); else toTop.classList.remove('show');
});
toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Year
document.getElementById('year').textContent = new Date().getFullYear().toString();

// Form 'send' -> open mail client with template
function handleSubmit(e){
  e.preventDefault();
  const form = e.target;
  const name = form.name.value.trim();
  const reply = form.reply.value.trim();
  const message = form.message.value.trim();
  if(!name || !reply || !message){ alert('Заполните все поля.'); return false; }
  const subject = encodeURIComponent('Запрос консультации — сайт');
  const body = encodeURIComponent(
`Имя: ${name}
Контакт: ${reply}

Сообщение:
${message}`);
  window.location.href = `mailto:zanger_krg@mail.ru?subject=${subject}&body=${body}`;
  return false;
}
