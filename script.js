document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. Dynamic Typing Effect for Hero Header
  // ==========================================
  const dynamicText = document.querySelector('.typing-text');
  if (dynamicText) {
    const words = ['Epic', 'Modern', 'Gaming', 'Dynamic', 'Bold'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
      const currentWord = words[wordIndex];

      if (isDeleting) {
        dynamicText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
      } else {
        dynamicText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
      }

      if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        setTimeout(typeEffect, 1800);
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(typeEffect, 400);
      } else {
        setTimeout(typeEffect, isDeleting ? 60 : 120);
      }
    }

    typeEffect();
  }

  // ==========================================
  // 2. Interactive 3D Card Tilt Effect
  // ==========================================
  const card = document.querySelector('.gaming-card');
  if (card) {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      const rotateX = (-y / rect.height) * 18;
      const rotateY = (x / rect.width) * 18;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) rotate(4deg)';
    });
  }

  // ==========================================
  // 3. Scroll Reveal Animations
  // ==========================================
  const elementsToAnimate = document.querySelectorAll('.about-box, .skill-card, .work-card, .section-heading');

  elementsToAnimate.forEach((el) => el.classList.add('reveal'));

  function revealOnScroll() {
    elementsToAnimate.forEach((element) => {
      const windowHeight = window.innerHeight;
      const elementTop = element.getBoundingClientRect().top;
      const elementVisible = 80;

      if (elementTop < windowHeight - elementVisible) {
        element.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();
});
