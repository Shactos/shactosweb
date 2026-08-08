document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. Play / Pause Control Toggle Simulation
  // ==========================================
  const globalPlayBtn = document.getElementById('globalPlayBtn');
  const heroPlayBtn = document.getElementById('heroPlayBtn');
  let isPlaying = false;

  function togglePlayState() {
    isPlaying = !isPlaying;
    const iconClass = isPlaying ? 'fa-solid fa-pause' : 'fa-solid fa-play';

    if (globalPlayBtn) globalPlayBtn.querySelector('i').className = iconClass;
    if (heroPlayBtn) heroPlayBtn.querySelector('i').className = iconClass;
  }

  if (globalPlayBtn) globalPlayBtn.addEventListener('click', togglePlayState);
  if (heroPlayBtn) heroPlayBtn.addEventListener('click', togglePlayState);

  // ==========================================
  // 2. Animated Particle Background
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
        this.speedX = (Math.random() - 0.5) * 0.8;
        this.speedY = (Math.random() - 0.5) * 0.8;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
      }
      draw() {
        ctx.fillStyle = '#1db954';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function initParticles() {
      particlesArray = [];
      const particleCount = Math.floor((canvas.width * canvas.height) / 22000);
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
  // 3. Scroll Trigger for Equalizer Skill Bars
  // ==========================================
  const eqFills = document.querySelectorAll('.eq-fill');

  function handleScrollAnimations() {
    eqFills.forEach((fill) => {
      const windowHeight = window.innerHeight;
      const elementTop = fill.getBoundingClientRect().top;

      if (elementTop < windowHeight - 50) {
        const targetWidth = fill.getAttribute('data-width');
        fill.style.width = targetWidth;
      }
    });
  }

  window.addEventListener('scroll', handleScrollAnimations);
  handleScrollAnimations();
});
