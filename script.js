const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

const carousel = document.querySelector('[data-carousel]');

if (carousel) {
  const slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
  const dots = Array.from(carousel.querySelectorAll('.carousel-dots button'));
  const prevButton = carousel.querySelector('.carousel-prev');
  const nextButton = carousel.querySelector('.carousel-next');
  const currentLabel = carousel.querySelector('[data-carousel-current]');
  let currentIndex = 0;
  let autoplayId;

  const formatNumber = (number) => String(number).padStart(2, '0');

  const showSlide = (index) => {
    currentIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle('is-active', slideIndex === currentIndex);
    });

    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle('is-active', dotIndex === currentIndex);
    });

    if (currentLabel) {
      currentLabel.textContent = formatNumber(currentIndex + 1);
    }
  };

  const nextSlide = () => showSlide(currentIndex + 1);
  const prevSlide = () => showSlide(currentIndex - 1);

  const restartAutoplay = () => {
    window.clearInterval(autoplayId);
    autoplayId = window.setInterval(nextSlide, 6500);
  };

  prevButton?.addEventListener('click', () => {
    prevSlide();
    restartAutoplay();
  });

  nextButton?.addEventListener('click', () => {
    nextSlide();
    restartAutoplay();
  });

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showSlide(index);
      restartAutoplay();
    });
  });

  carousel.addEventListener('mouseenter', () => window.clearInterval(autoplayId));
  carousel.addEventListener('mouseleave', restartAutoplay);

  showSlide(0);
  restartAutoplay();
}
