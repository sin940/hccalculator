/* Independent, responsive snowfall: PC + mobile. No dependencies. */
(() => {
  'use strict';
  function boot() {
    const canvas = document.getElementById('snow-canvas');
    if (!canvas || canvas.dataset.snowStarted === 'true') return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;
    canvas.dataset.snowStarted = 'true';

    let width = 0, height = 0, flakes = [], animationId = 0, lastTime = 0;
    let mobile = false;
    const random = (min, max) => min + Math.random() * (max - min);
    function makeFlake(randomY = false) {
      return {
        x: random(0, width),
        y: randomY ? random(0, height) : random(-height * .15 - 30, -5),
        radius: random(mobile ? 1.1 : 1.2, mobile ? 3 : 3.7),
        speed: random(18, mobile ? 52 : 62),
        sway: random(6, 20),
        phase: random(0, Math.PI * 2),
        alpha: random(.45, .95)
      };
    }
    function resize() {
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      mobile = width < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(mobile ? 65 : 115, Math.max(mobile ? 32 : 60, Math.round(width * height / (mobile ? 6500 : 12500))));
      flakes = Array.from({ length: count }, () => makeFlake(true));
    }
    function frame(time) {
      if (document.hidden) { animationId = 0; lastTime = 0; return; }
      const dt = lastTime ? Math.min((time - lastTime) / 1000, .05) : 1 / 60;
      lastTime = time;
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speed * dt;
        f.phase += dt * .9;
        f.x += (Math.sin(f.phase) * f.sway * .35 + 5) * dt;
        if (f.y > height + f.radius) flakes[i] = makeFlake();
        else if (f.x > width + 10) f.x = -10;
        const current = flakes[i];
        ctx.beginPath();
        ctx.arc(current.x, current.y, current.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${current.alpha})`;
        ctx.fill();
      }
      animationId = requestAnimationFrame(frame);
    }
    let resizeId;
    window.addEventListener('resize', () => {
      clearTimeout(resizeId);
      resizeId = setTimeout(resize, 120);
    }, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !animationId) animationId = requestAnimationFrame(frame);
    });
    resize();
    animationId = requestAnimationFrame(frame);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();
