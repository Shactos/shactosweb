document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. Custom Smooth Dual-Ring Glow Cursor
  // ==========================================
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorOutline = document.querySelector('.cursor-outline');

  if (cursorDot && cursorOutline) {
    window.addEventListener('mousemove', (e) => {
      const posX = e.clientX;
      const posY = e.clientY;

      // Primary dot follows instantly
      cursorDot.style.left = `${posX}px`;
      cursorDot.style.top = `${posY}px`;

      // Outer ring follows with smooth physics delay
      cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
      }, { duration: 400, fill: "forwards" });
    });

    // Enlarge cursor when hovering interactive elements
    const hoverables = document.querySelectorAll('a, .btn, .about-box, .skill-card, .work-card');
    hoverables.forEach(item => {
      item.addEventListener('mouseenter', () => document.body.classList.add('hovered'));
      item.addEventListener('mouseleave', () => document.body.classList.remove('hovered'));
    });
  }

  // ==========================================
  // 2. Interactive Network Canvas Particle System
  // ==========================================
  const canvas = document.getElementById('particle-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 1.2;
        this.speedY = (Math.random() - 0.5) * 1.2;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
      }
      draw() {
        ctx.fillStyle = 'rgba(141, 92, 255, 0.4)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function initParticles() {
      particlesArray = [];
      const particleCount = Math.floor((canvas.width * canvas.height) / 18000);
      for (let i = 0; i < particleCount; i++) {
        particlesArray.push(new Particle());
      }
    }

    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particlesArray.forEach(p => {
        p.update();
        p.draw();
      });
      requestAnimationFrame(animateParticles);
    }

    initParticles();
    animateParticles();
  }

  // ==========================================
  // 3. Dynamic Typing Text Generator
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
  // 4. Interactive 3D Card Tilt Effect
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
  // 5. Scroll Reveal & Dynamic Progress Bars
  // ==========================================
  const elementsToAnimate = document.querySelectorAll('.about-box, .skill-card, .work-card, .section-heading');
  elementsToAnimate.forEach((el) => el.classList.add('reveal'));

  function handleScrollAnimations() {
    elementsToAnimate.forEach((element) => {
      const windowHeight = window.innerHeight;
      const elementTop = element.getBoundingClientRect().top;
      const elementVisible = 80;

      if (elementTop < windowHeight - elementVisible) {
        element.classList.add('active');

        // If it's a skill card, fill progress line dynamically
        if (element.classList.contains('skill-card')) {
          const progressLine = element.querySelector('.skill-line span');
          if (progressLine) {
            const targetWidth = progressLine.getAttribute('data-width');
            progressLine.style.width = targetWidth;
          }
        }
      }
    });
  }

  window.addEventListener('scroll', handleScrollAnimations);
  handleScrollAnimations();
});