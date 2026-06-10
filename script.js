document.addEventListener("DOMContentLoaded", () => {

  const splash = document.getElementById('splash-screen');
  if (splash) {
    setTimeout(() => {
      splash.classList.add('fade-out');
      setTimeout(() => splash.remove(), 800);
    }, 1800);
  }

  //  回到頂部按鈕 (新增) 
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 影片預設音量
  const allVideos = document.querySelectorAll("video");
  if (allVideos.length >= 1) allVideos[0].volume = 0.5;
  if (allVideos.length >= 2) allVideos[1].volume = 0.15;
  if (allVideos.length >= 3) allVideos[2].volume = 0.8;
  if (allVideos.length >= 4) allVideos[3].volume = 1;

  //  游標軌跡 
  const trail = [];
  const TRAIL_COUNT = 12;
  const colors = ['#F4C0D1', '#D6B2A3', '#F7D9C4', '#E8C9E9', '#B8D4F0', '#FFF5CC'];

  for (let i = 0; i < TRAIL_COUNT; i++) {
    const star = document.createElement('div');
    star.className = 'cursor-star';
    star.style.cssText = `
      position: fixed; pointer-events: none; z-index: 9999;
      width: 8px; height: 8px; border-radius: 50%;
      transform: translate(-50%, -50%) scale(0);
      transition: transform 0.15s ease, opacity 0.4s ease;
      opacity: 0;
    `;
    document.body.appendChild(star);
    trail.push({ el: star, x: 0, y: 0, life: 0 });
  }

  let mouseX = 0, mouseY = 0;
  let trailIndex = 0;
  const starShapes = ['✦', '✧', '˚', '·', '⋆', '✩'];

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    const star = trail[trailIndex % TRAIL_COUNT];
    const el = star.el;

    el.style.left = mouseX + 'px';
    el.style.top = mouseY + 'px';
    el.style.color = colors[Math.floor(Math.random() * colors.length)];
    el.style.fontSize = (8 + Math.random() * 10) + 'px';
    el.style.fontFamily = 'sans-serif';
    el.style.width = 'auto';
    el.style.height = 'auto';
    el.style.background = 'none';
    el.textContent = starShapes[Math.floor(Math.random() * starShapes.length)];
    el.style.textShadow = `0 0 6px ${colors[Math.floor(Math.random() * colors.length)]}`;
    el.style.opacity = '1';
    el.style.transform = `translate(-50%, -50%) scale(1) rotate(${Math.random() * 30 - 15}deg)`;

    clearTimeout(el._fadeTimer);
    el._fadeTimer = setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = `translate(-50%, -50%) scale(0) rotate(30deg)`;
    }, 200 + Math.random() * 200);

    trailIndex++;
  });

  // 飄落粒子 
  const canvas = document.createElement('canvas');
  canvas.id = 'particle-canvas';
  canvas.style.cssText = `
    position: fixed; top: 0; left: 0; width: 100%; height: 100%;
    pointer-events: none; z-index: 0; opacity: 0.55;
  `;
  document.body.prepend(canvas);

  const ctx = canvas.getContext('2d');
  const particles = [];
  const PARTICLE_COUNT = 38;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const particleSymbols = ['✦', '✧', '⋆', '˚', '·', '✩', '꩜', '⌖'];
  const particleColors = ['#F4C0D1', '#D6B2A3', '#E8D9F0', '#B8D4F0', '#F9E4B7', '#D4EAD0'];

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      symbol: particleSymbols[Math.floor(Math.random() * particleSymbols.length)],
      color: particleColors[Math.floor(Math.random() * particleColors.length)],
      size: 10 + Math.random() * 10,
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: 0.15 + Math.random() * 0.25,
      opacity: 0.2 + Math.random() * 0.5,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.01,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.01 + Math.random() * 0.02,
    });
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.y += p.speedY;
      p.wobble += p.wobbleSpeed;
      p.x += p.speedX + Math.sin(p.wobble) * 0.3;
      p.rotation += p.rotSpeed;
      if (p.y > canvas.height + 20) {
        p.y = -20;
        p.x = Math.random() * canvas.width;
      }
      if (p.x < -20) p.x = canvas.width + 20;
      if (p.x > canvas.width + 20) p.x = -20;

      ctx.save();
      ctx.globalAlpha = p.opacity;
      ctx.font = `${p.size}px sans-serif`;
      ctx.fillStyle = p.color;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillText(p.symbol, 0, 0);
      ctx.restore();
    });
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  // 進場動畫
  const sections = document.querySelectorAll('.portfolio-section, .about-section, .contact-section');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  sections.forEach(s => {
    s.classList.add('scroll-fade');
    observer.observe(s);
  });

  //  About 背景 
  
  const aboutSection = document.querySelector('.about-section');
  if (aboutSection) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      aboutSection.style.backgroundPosition = `center ${-scrolled * 0.3}px`;
    });
  }

  //  2.5D 滑鼠視差特效 
  const heroSections = document.querySelectorAll(".carousel.custom-frame");
  heroSections.forEach((heroSection) => {
    if (heroSection.id === "storybookCarousel") return;

    heroSection.addEventListener("mousemove", (e) => {
      const rect = heroSection.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      const activeLayers = heroSection.querySelectorAll(".carousel-item.active .parallax-layer");
      activeLayers.forEach((layer) => {
        let speed = 0;
        if (layer.classList.contains("layer-4")) speed = 3;
        else if (layer.classList.contains("layer-3")) speed = 8;
        else if (layer.classList.contains("layer-2")) speed = 15;
        else if (layer.classList.contains("layer-1")) speed = 25;
        layer.style.transform = `translate3d(${Math.round(-(x * speed))}px, ${Math.round(-(y * speed))}px, 0)`;
      });
    });

    heroSection.addEventListener("mouseleave", () => {
      heroSection.querySelectorAll(".carousel-item.active .parallax-layer").forEach(layer => {
        layer.style.transform = "translate3d(0px, 0px, 0)";
        layer.style.transition = "transform 0.5s ease";
      });
    });

    heroSection.addEventListener("mouseenter", () => {
      heroSection.querySelectorAll(".carousel-item.active .parallax-layer").forEach(layer => {
        layer.style.transition = "transform 0.1s cubic-bezier(0.25, 0.46, 0.45, 0.94)";
      });
    });
  });

  //  繪本打字機特效與進度條 
  function resetTypewriter(slide) {
    slide.querySelectorAll('.typewriter-line').forEach(line => { line.textContent = ''; });
  }

  function startTypewriter(slide) {
    resetTypewriter(slide);
    const lines = slide.querySelectorAll('.typewriter-line');
    let currentLine = 0;

    function typeLine() {
      if (currentLine >= lines.length) return;
      const line = lines[currentLine];
      const text = line.getAttribute('data-text');
      if (!text) { currentLine++; typeLine(); return; }
      let charIndex = 0;
      function typeChar() {
        if (charIndex < text.length) {
          line.textContent += text.charAt(charIndex);
          charIndex++;
          setTimeout(typeChar, 40);
        } else {
          currentLine++;
          setTimeout(typeLine, 300);
        }
      }
      typeChar();
    }
    setTimeout(typeLine, 400);
  }

  const storyCarouselEl = document.getElementById('storybookCarousel');
  const storyPageLabel = document.getElementById('storyPageLabel');

  if (storyCarouselEl) {
    // 初始化頁數
    const totalItems = storyCarouselEl.querySelectorAll('.carousel-item').length;
    if(storyPageLabel) {
      storyPageLabel.textContent = `第 1 頁 / 共 ${totalItems} 頁`;
    }

    storyCarouselEl.addEventListener('slid.bs.carousel', (e) => {
      // 觸發打字機
      startTypewriter(e.relatedTarget);
      
      // 更新頁碼
      if(storyPageLabel) {
        storyPageLabel.textContent = `第 ${e.to + 1} 頁 / 共 ${totalItems} 頁`;
      }
    });

    const firstStorySlide = storyCarouselEl.querySelector('.carousel-item.active');
    if (firstStorySlide) startTypewriter(firstStorySlide);
  }

});