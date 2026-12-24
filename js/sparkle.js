/* Flower petals drift down from the cursor, with a small flurry on click or tap.
   Turns itself off for people who prefer reduced motion. */
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const COLORS = ["#FFFFFF", "#FFFDF7", "#FFFAF0"]; // white petals
  const cv = document.createElement("canvas");
  cv.id = "sparkles";
  cv.setAttribute("aria-hidden", "true");
  document.body.appendChild(cv);
  const ctx = cv.getContext("2d");
  let W = 0, H = 0, dpr = 1;
  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  size(); addEventListener("resize", size);

  const parts = [];
  let last = 0, running = false;

  function spawn(x, y, n, spread, speed) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, v = Math.random() * speed;
      parts.push({
        x: x + (Math.random() - .5) * spread, y: y + (Math.random() - .5) * spread,
        vx: Math.cos(a) * v, vy: Math.sin(a) * v * .6 + .2,
        r: 3.5 + Math.random() * 3, life: 0, max: 70 + Math.random() * 50,
        rot: Math.random() * Math.PI * 2, spin: (Math.random() - .5) * .07,
        sway: Math.random() * Math.PI * 2, flip: Math.random() * Math.PI * 2,
        c: COLORS[(Math.random() * COLORS.length) | 0]
      });
    }
    if (parts.length > 140) parts.splice(0, parts.length - 140);
    if (!running) { running = true; requestAnimationFrame(frame); }
  }

  // a single soft petal: rounded at the top, pinched at the base, with a faint vein
  function petal(p, alpha) {
    const r = p.r, squash = .45 + .55 * Math.abs(Math.cos(p.flip));   // tumbling in 3D
    ctx.save();
    ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(squash, 1);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.c;
    ctx.beginPath();
    ctx.moveTo(0, r);
    ctx.bezierCurveTo(r * 1.1, r * .3, r * .9, -r * .9, 0, -r);
    ctx.bezierCurveTo(-r * .9, -r * .9, -r * 1.1, r * .3, 0, r);
    ctx.fill();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = "#B8913A"; ctx.lineWidth = .8 / squash > 1.6 ? 1.6 : .8;   // fine gold edge
    ctx.stroke();
    ctx.restore();
  }

  function frame() {
    ctx.clearRect(0, 0, W, H);
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.life++; p.sway += .06; p.flip += .05;
      p.vx = p.vx * .95 + Math.sin(p.sway) * .05;        // flutter side to side
      p.vy = Math.min(p.vy * .97 + .025, 1.3);            // drift down gently
      p.x += p.vx; p.y += p.vy; p.rot += p.spin;
      const t = p.life / p.max;
      if (t >= 1) { parts.splice(i, 1); continue; }
      petal(p, t < .1 ? t / .1 : 1 - Math.pow((t - .1) / .9, 2));
    }
    if (parts.length) requestAnimationFrame(frame); else { running = false; ctx.clearRect(0, 0, W, H); }
  }

  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const now = performance.now();
    if (now - last < 55) return;
    last = now;
    spawn(e.clientX, e.clientY + 6, 1, 8, .6);
  }, { passive: true });

  addEventListener("pointerdown", (e) => spawn(e.clientX, e.clientY, 12, 8, 2.4), { passive: true });
})();
