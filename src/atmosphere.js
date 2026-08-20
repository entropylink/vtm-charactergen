/* atmosphere.js — canvas atmosphere for VtM Toon Studio.
   Blood behaves like a "drip & run" overlay: rivulets run down from the top
   spikes with a smooth viscous motion, feed a coherently-rising pool (with
   ripples), plus drifting blood embers and bats.

   Rendering runs inside a Web Worker via OffscreenCanvas when supported, so
   the background stays perfectly smooth even while pdf-lib fills sheets on
   the main thread. Falls back to main-thread rendering otherwise.
   Self-contained; pauses when hidden; respects prefers-reduced-motion. */
(function () {
  "use strict";

  // ---- render engine: NO window/document references (worker-safe) ----
  function ENGINE(canvas, W0, H0, DPR, reduce) {
    var ctx = canvas.getContext("2d");
    var W = 0, H = 0, rafId = 0, last = 0, running = false;

    var EMBER_COUNT = 44;
    var N_ORIGINS = 10;
    var MAX_RIVULETS = 9;
    var SPAWN_MIN = 0.7, SPAWN_MAX = 2.2;
    var HEAD_GROW = 0.6, HEAD_MAX = 7;
    var POOL_MAX_FRAC = 0.30;
    var POOL_GAIN = 2.0;

    var embers = [], bats = [], origins = [], rivulets = [], ripples = [], poolArea = 0, spawnTimer = 0;

    var raf = (typeof requestAnimationFrame === "function")
      ? requestAnimationFrame
      : function (cb) { return setTimeout(function () { cb(now()); }, 33); };
    var craf = (typeof cancelAnimationFrame === "function") ? cancelAnimationFrame : clearTimeout;
    function now() { return (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now(); }

    function rand(a, b) { return a + Math.random() * (b - a); }

    function setSize(w, h) {
      W = w; H = h;
      canvas.width = Math.round(W * DPR);
      canvas.height = Math.round(H * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    function poolLevel() { return Math.min(POOL_MAX_FRAC * H, poolArea / W); }

    function spawnEmber(atBottom) {
      var gold = Math.random() < 0.16;
      return { x: rand(0, W), y: atBottom ? H + rand(0, 40) : rand(0, H), r: rand(0.6, 2.4),
        sp: rand(6, 24), dr: rand(-10, 10), ph: rand(0, Math.PI * 2), fl: rand(0.5, 1.5),
        rgb: gold ? "216,168,86" : "196,40,34" };
    }
    function spawnBat() {
      return { x: rand(-60, W + 60), y: rand(H * 0.08, H * 0.55), w: rand(14, 26),
        vx: rand(8, 20) * (Math.random() < 0.5 ? -1 : 1), ph: rand(0, Math.PI * 2), flap: rand(6, 10), a: rand(0.05, 0.12) };
    }
    function makeOrigins() {
      origins = [];
      for (var i = 0; i < N_ORIGINS; i++) {
        origins.push({ fx: (i + 0.5) / N_ORIGINS + rand(-0.035, 0.035), spike: rand(24, 120), topW: rand(4, 8) });
      }
    }
    function spawnRivulet() {
      var o = origins[(Math.random() * origins.length) | 0];
      var bv = rand(9, 20);
      rivulets.push({ x: o.fx * W, top: o.spike, y: o.spike + 2,
        vy: bv, baseV: bv, accel: rand(16, 34), vmax: rand(130, 240),
        target: bv, targetBase: bv, tT: rand(0.4, 1.1), ease: rand(2.6, 4.4),
        r: rand(1.4, 2.4), w: rand(1.6, 3.2), drain: 0 });
    }

    function init() {
      embers = []; for (var i = 0; i < EMBER_COUNT; i++) embers.push(spawnEmber(false));
      bats = []; var n = W < 640 ? 2 : 4; for (var j = 0; j < n; j++) bats.push(spawnBat());
      makeOrigins(); rivulets = []; ripples = []; spawnTimer = 0;
      for (var k = 0; k < 4; k++) spawnRivulet();
    }

    function drawSpike(o) {
      var x = o.fx * W, len = o.spike, w = o.topW;
      var g = ctx.createLinearGradient(x, 0, x, len);
      g.addColorStop(0, "rgba(110,14,22,0.95)");
      g.addColorStop(1, "rgba(70,8,14,0.98)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(x - w, 0);
      ctx.quadraticCurveTo(x - w * 0.4, len * 0.72, x, len);
      ctx.quadraticCurveTo(x + w * 0.4, len * 0.72, x + w, 0);
      ctx.closePath();
      ctx.fill();
    }

    function drawRivulet(r) {
      var x = r.x, a = r.drain > 0 ? Math.max(0, 1 - r.drain / 1.2) : 1;
      var w0 = r.w * 0.4, wh = Math.max(w0, r.r * 0.85);
      var g = ctx.createLinearGradient(x, r.top, x, r.y);
      g.addColorStop(0, "rgba(96,10,16," + (0.5 * a).toFixed(3) + ")");
      g.addColorStop(1, "rgba(140,16,24," + (0.95 * a).toFixed(3) + ")");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(x - w0, r.top);
      ctx.lineTo(x - wh, r.y);
      ctx.quadraticCurveTo(x - wh, r.y + r.r * 1.3, x, r.y + r.r * 1.5);
      ctx.quadraticCurveTo(x + wh, r.y + r.r * 1.3, x + wh, r.y);
      ctx.lineTo(x + w0, r.top);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(190,60,64," + (0.28 * a).toFixed(3) + ")";
      ctx.lineWidth = Math.max(0.6, r.w * 0.35);
      ctx.beginPath();
      ctx.moveTo(x - w0 * 0.2, r.top + 4);
      ctx.lineTo(x - wh * 0.2, r.y - r.r);
      ctx.stroke();
    }

    function drawPool(poolY, t) {
      if (poolY >= H) return;
      var g = ctx.createLinearGradient(0, poolY, 0, H);
      g.addColorStop(0, "rgba(122,14,22,0.96)");
      g.addColorStop(1, "rgba(58,8,14,0.98)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, H);
      ctx.lineTo(0, poolY);
      for (var x = 0; x <= W; x += 12) ctx.lineTo(x, poolY + Math.sin(x / 55 + t * 1.1) * 3 + Math.sin(x / 17 - t * 1.7) * 1.3);
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(178,34,44,0.4)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (var sx = 0; sx <= W; sx += 12) {
        var sy = poolY + Math.sin(sx / 55 + t * 1.1) * 3 + Math.sin(sx / 17 - t * 1.7) * 1.3;
        if (sx === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
    }

    function drawBat(b, t) {
      var f = 0.55 + 0.45 * Math.sin(t * (b.flap / 6) + b.ph), w = b.w;
      ctx.save();
      ctx.translate(b.x, b.y + Math.sin(t * 0.5 + b.ph) * 6);
      ctx.fillStyle = "rgba(120,18,24," + b.a.toFixed(3) + ")";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(w * 0.45, -w * 0.55 * f, w, -w * 0.18 * f);
      ctx.lineTo(w * 0.72, w * 0.12); ctx.lineTo(w * 0.9, w * 0.34); ctx.lineTo(w * 0.46, w * 0.16);
      ctx.lineTo(0, w * 0.30);
      ctx.lineTo(-w * 0.46, w * 0.16); ctx.lineTo(-w * 0.9, w * 0.34); ctx.lineTo(-w * 0.72, w * 0.12);
      ctx.quadraticCurveTo(-w * 0.45, -w * 0.55 * f, -w, -w * 0.18 * f);
      ctx.closePath(); ctx.fill();
      ctx.restore();
    }

    function step(dt, poolY) {
      spawnTimer -= dt;
      if (spawnTimer <= 0 && rivulets.length < MAX_RIVULETS) { spawnRivulet(); spawnTimer = rand(SPAWN_MIN, SPAWN_MAX); }
      for (var i = rivulets.length - 1; i >= 0; i--) {
        var r = rivulets[i];
        if (r.drain > 0) { r.drain += dt; if (r.drain > 1.2) rivulets.splice(i, 1); continue; }
        r.baseV = Math.min(r.vmax, r.baseV + r.accel * dt);
        r.tT -= dt;
        if (r.tT <= 0) { r.targetBase = r.baseV * rand(0.5, 1.35); r.tT = rand(0.6, 2.2); }
        r.target += (r.targetBase - r.target) * (1 - Math.exp(-2.5 * dt));
        r.vy += (r.target - r.vy) * (1 - Math.exp(-r.ease * dt));
        r.y += r.vy * dt;
        r.r = Math.min(HEAD_MAX, r.r + HEAD_GROW * dt);
        if (r.y >= poolY) {
          var len = Math.max(0, poolY - r.top);
          var vol = len * ((r.w + r.r * 0.8) / 2) * 0.5 + Math.PI * r.r * r.r;
          if (poolArea / W < POOL_MAX_FRAC * H) poolArea += vol * POOL_GAIN;
          ripples.push({ x: r.x, r: 2, life: 1, max: rand(16, 30) });
          r.y = poolY; r.drain = 0.0001;
        }
      }
      for (var rp = ripples.length - 1; rp >= 0; rp--) {
        var R = ripples[rp];
        R.r += 34 * dt; R.life -= dt / 1.1;
        if (R.life <= 0 || R.r > R.max) ripples.splice(rp, 1);
      }
    }

    function frame(ts) {
      var dt = Math.min((ts - last) / 1000, 0.05);
      last = ts;
      var t = ts / 1000;
      var poolY = H - poolLevel();
      ctx.clearRect(0, 0, W, H);

      ctx.globalCompositeOperation = "source-over";
      for (var b = 0; b < bats.length; b++) {
        var bt = bats[b];
        bt.x += bt.vx * dt;
        if (bt.vx > 0 && bt.x > W + 70) { bats[b] = spawnBat(); bats[b].x = -70; }
        else if (bt.vx < 0 && bt.x < -70) { bats[b] = spawnBat(); bats[b].x = W + 70; }
        drawBat(bt, t);
      }

      step(dt, poolY);
      drawPool(poolY, t);

      for (var rp = 0; rp < ripples.length; rp++) {
        var R = ripples[rp];
        ctx.strokeStyle = "rgba(190,44,52," + (R.life * 0.5).toFixed(3) + ")";
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.ellipse(R.x, poolY, R.r, R.r * 0.36, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.globalCompositeOperation = "lighter";
      for (var i = 0; i < embers.length; i++) {
        var e = embers[i];
        e.y -= e.sp * dt;
        e.x += Math.sin(t * 0.6 + e.ph) * e.dr * dt;
        if (e.y < -8) { embers[i] = spawnEmber(true); continue; }
        var a = 0.18 + 0.34 * (0.5 + 0.5 * Math.sin(t * e.fl + e.ph));
        var rad = e.r * 6;
        var g = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, rad);
        g.addColorStop(0, "rgba(" + e.rgb + "," + a.toFixed(3) + ")");
        g.addColorStop(1, "rgba(" + e.rgb + ",0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(e.x, e.y, rad, 0, Math.PI * 2); ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";
      for (var s = 0; s < origins.length; s++) drawSpike(origins[s]);
      for (var ri = 0; ri < rivulets.length; ri++) drawRivulet(rivulets[ri]);

      if (running) rafId = raf(frame);
    }

    function renderStatic() {
      poolArea = POOL_MAX_FRAC * H * W * 0.5;
      var poolY = H - poolLevel();
      ctx.clearRect(0, 0, W, H);
      drawPool(poolY, 0);
      for (var s = 0; s < origins.length; s++) drawSpike(origins[s]);
      for (var ri = 0; ri < rivulets.length; ri++) { rivulets[ri].y = rand(origins[0].spike, poolY); drawRivulet(rivulets[ri]); }
    }

    function start() {
      craf(rafId);
      running = true;
      if (reduce) { running = false; renderStatic(); return; }
      last = now();
      rafId = raf(frame);
    }
    function stop() { running = false; craf(rafId); }

    setSize(W0, H0);
    init();
    start();

    return {
      resize: function (d) {
        var frac = H > 0 ? poolLevel() / H : 0; // preserve blood level
        setSize(d.w, d.h);
        init();
        poolArea = frac * H * W;
        start();
      },
      vis: function (d) { if (d.hidden) stop(); else start(); },
    };
  }

  // ---- bootstrap: worker + OffscreenCanvas when possible ----
  var canvas = document.querySelector(".vbg-embers");
  if (!canvas || !canvas.getContext) return;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var DPR = Math.min(window.devicePixelRatio || 1, 2);
  function dims() {
    return { w: canvas.clientWidth || window.innerWidth, h: canvas.clientHeight || window.innerHeight };
  }

  var d0 = dims(), eng = null, worker = null;
  var canOffscreen = !!(canvas.transferControlToOffscreen && window.Worker && window.Blob && window.URL);
  if (canOffscreen) {
    try {
      var src = "var ENGINE=" + ENGINE.toString() + ";" +
        "var eng=null;" +
        "onmessage=function(e){var d=e.data;" +
        "if(d.type==='init'){eng=ENGINE(d.canvas,d.w,d.h,d.dpr,d.reduce);}" +
        "else if(eng&&eng[d.type]){eng[d.type](d);}};";
      worker = new Worker(URL.createObjectURL(new Blob([src], { type: "application/javascript" })));
      var off = canvas.transferControlToOffscreen();
      worker.postMessage({ type: "init", canvas: off, w: d0.w, h: d0.h, dpr: DPR, reduce: reduce }, [off]);
    } catch (e) {
      worker = null; // fall back to main thread below
    }
  }
  if (!worker) eng = ENGINE(canvas, d0.w, d0.h, DPR, reduce);

  function send(msg) {
    if (worker) worker.postMessage(msg);
    else if (eng && eng[msg.type]) eng[msg.type](msg);
  }
  window.addEventListener("resize", function () {
    var d = dims();
    send({ type: "resize", w: d.w, h: d.h });
  });
  document.addEventListener("visibilitychange", function () {
    send({ type: "vis", hidden: document.hidden });
  });
})();
