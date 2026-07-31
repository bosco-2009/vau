
const navbar = document.getElementById('navbar');
if (navbar) {
  if (!navbar.classList.contains('solid')) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    });
  }
}
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
  });
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });
}
function openLightbox(src) {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  if (lb && img) {
    img.src = src;
    lb.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}
function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (lb) {
    lb.classList.remove('active');
    document.body.style.overflow = '';
  }
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
const lbImg = document.getElementById('lightboxImg');
if (lbImg) lbImg.addEventListener('click', e => e.stopPropagation());

// WhatsApp form
function sendWhatsApp(e) {
  e.preventDefault();
  const nome = document.getElementById('nome').value.trim();
  const telefone = document.getElementById('telefone').value.trim();
  const mensagem = (document.getElementById('mensagem') && document.getElementById('mensagem').value.trim()) || '';
  const whatsappNumber = '5521975202508';
  let text = 'Olá! Gostaria de agendar uma visita no Vau de Jaboc.%0A%0A';
  text += '*Nome:* ' + encodeURIComponent(nome) + '%0A';
  text += '*Telefone:* ' + encodeURIComponent(telefone);
  if (mensagem) text += '%0A*Mensagem:* ' + encodeURIComponent(mensagem);
  window.open('https://wa.me/' + whatsappNumber + '?text=' + text, '_blank');
}


// About image auto-slider
(function () {
  const sliders = document.querySelectorAll('.about-slider');
  sliders.forEach(function (slider) {
    const slides = slider.querySelectorAll('.slide');
    const dots = slider.querySelectorAll('.dot');
    if (!slides.length) return;
    let current = 0;
    let timer;

    function goTo(index) {
      slides[current].classList.remove('active');
      if (dots[current]) dots[current].classList.remove('active');
      current = index;
      if (current >= slides.length) current = 0;
      if (current < 0) current = slides.length - 1;
      slides[current].classList.add('active');
      if (dots[current]) dots[current].classList.add('active');
    }

    function next() {
      goTo(current + 1);
    }

    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        goTo(i);
        resetTimer();
      });
    });

    function resetTimer() {
      clearInterval(timer);
      timer = setInterval(next, 4200);
    }

    resetTimer();
  });
})();
