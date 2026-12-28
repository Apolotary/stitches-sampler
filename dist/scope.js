(() => {
  "use strict";
  const canvas = document.getElementById("scope");
  const button = document.getElementById("scope-motion");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const tau = Math.PI * 2;
  const rings = 320;
  const sides = 40;
  const count = rings * sides;
  const px = new Float32Array(count);
  const py = new Float32Array(count);
  const depth = new Float32Array(count);
  const light = new Float32Array(count);
  const cos = new Float32Array(sides);
  const sin = new Float32Array(sides);
  for (let j = 0; j < sides; j++) {
    cos[j] = Math.cos(tau * j / sides);
    sin[j] = Math.sin(tau * j / sides);
  }

  const stops = [[76, 28, 24], [148, 45, 35], [214, 64, 46], [249, 86, 58], [255, 148, 102], [255, 211, 153]];
  const ink = Array.from({length: 24}, (_, i) => {
    const n = i * (stops.length - 1) / 23;
    const a = stops[Math.floor(n)], b = stops[Math.min(stops.length - 1, Math.ceil(n))];
    return 'rgb(' + a.map((v, k) => Math.round(v + (b[k] - v) * (n % 1))).join(',') + ')';
  });
  let width = 0, height = 0, dpr = 1;
  let zw = 0, zh = 0, zs = 1, zBuffer, surfacePixels;
  const surface = document.createElement("canvas");
  const surfaceCtx = surface.getContext("2d");
  let active = !reducedMotion.matches, visible = true, raf = 0, last = 0, time = 0;
  let pointerX = 0, pointerY = 0, tiltX = 0, tiltY = 0;

  function geometry() {
    const beat = time * .18;
    const angle = .12 + .1 * Math.sin(beat * .56) + tiltX * .11;
    const pitch = -.13 + .055 * Math.cos(beat * .7) + tiltY * .09;
    const ca = Math.cos(angle), sa = Math.sin(angle), cp = Math.cos(pitch), sp = Math.sin(pitch);
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (let i = 0; i < rings; i++) {
      const u = tau * i / rings;
      const bend = .32 + .10 * Math.sin(beat * .78);
      const v = 2 * u - bend;
      const x = .43 * Math.sin(u + .70) + .78 * Math.sin(v);
      const y = .245 * Math.cos(u + .70) - .49 * Math.cos(v);
      const z = .29 * Math.sin(3 * u + .48) + .08 * Math.sin(u);
      let tx = .43 * Math.cos(u + .70) + 1.56 * Math.cos(v);
      let ty = -.245 * Math.sin(u + .70) + .98 * Math.sin(v);
      let tz = .87 * Math.cos(3 * u + .48) + .08 * Math.cos(u);
      const tl = Math.hypot(tx, ty, tz);
      tx /= tl; ty /= tl; tz /= tl;
      // A moving frame around the closed sound trace. Each rib lies in its normal plane.
      const nl = Math.hypot(tx, ty);
      const nx = -ty / nl, ny = tx / nl;
      const bx = -tz * ny, by = tz * nx, bz = nl;
      const rotation = u + .9 * Math.sin(2 * u - .55 + .22 * Math.sin(beat)) + .10 * Math.sin(beat * .8);
      const co = Math.cos(rotation), si = Math.sin(rotation);
      const breadth = .30 + .038 * Math.sin(3 * u + .1 + .28 * Math.sin(beat * .6));
      const thickness = .113 + .028 * Math.cos(2 * u - .8);
      for (let j = 0; j < sides; j++) {
        const index = i * sides + j;
        const a = breadth * cos[j], b = thickness * sin[j];
        const n = a * co - b * si, d = a * si + b * co;
        const wx = x + nx * n + bx * d, wy = y + ny * n + by * d, wz = z + bz * d;
        const rx = wx * ca + wz * sa, rz = wz * ca - wx * sa;
        const ry = wy * cp - rz * sp, cz = rz * cp + wy * sp;
        const lens = 3.9 / (3.9 - cz);
        px[index] = (rx + .07 * ry) * lens;
        py[index] = (-ry + .07 * rx) * lens;
        depth[index] = cz;
        minX = Math.min(minX, px[index]); maxX = Math.max(maxX, px[index]);
        minY = Math.min(minY, py[index]); maxY = Math.max(maxY, py[index]);

        const sn = cos[j] / breadth, sd = sin[j] / thickness;
        const norm = Math.hypot(sn, sd);
        const n1 = (sn * co - sd * si) / norm, n2 = (sn * si + sd * co) / norm;
        const litNormal = (-.37 * nx + .60 * ny) * n1 + (-.37 * bx + .60 * by + .71 * bz) * n2;
        const gleam = Math.pow(Math.max(0, litNormal), 3);
        light[index] = .16 + .28 * (cz + .68) + .36 * gleam + .18 * Math.max(0, litNormal);
      }
    }
    const scaleX = width * .94 / (maxX - minX), scaleY = height * .86 / (maxY - minY);
    const midX = (minX + maxX) * .5, midY = (minY + maxY) * .5;
    for (let k = 0; k < count; k++) {
      px[k] = (px[k] - midX) * scaleX + width * .50;
      py[k] = (py[k] - midY) * scaleY + height * .50;
    }
  }

  // A small depth buffer hides the sections of the winding underneath other folds.
  function triangle(a, b, c) {
    const x0 = px[a] * zs, y0 = py[a] * zs;
    const dx1 = (px[b] - px[a]) * zs, dy1 = (py[b] - py[a]) * zs;
    const dx2 = (px[c] - px[a]) * zs, dy2 = (py[c] - py[a]) * zs;
    const area = dx1 * dy2 - dx2 * dy1;
    if (area < .01) return;
    const x1 = Math.max(0, Math.ceil(x0 + Math.min(0, dx1, dx2)));
    const x2 = Math.min(zw - 1, Math.floor(x0 + Math.max(0, dx1, dx2)));
    const y1 = Math.max(0, Math.ceil(y0 + Math.min(0, dy1, dy2)));
    const y2 = Math.min(zh - 1, Math.floor(y0 + Math.max(0, dy1, dy2)));
    const dz1 = depth[b] - depth[a], dz2 = depth[c] - depth[a];
    const dzx = (dz1 * dy2 - dz2 * dy1) / area, dzy = (dx1 * dz2 - dx2 * dz1) / area;
    for (let row = y1; row <= y2; row++) {
      const dy = row - y0, dx = x1 - x0;
      let s = dx * dy2 - dy * dx2, t = dy * dx1 - dx * dy1;
      let z = depth[a] + dzx * dx + dzy * dy;
      let index = row * zw + x1;
      for (let col = x1; col <= x2; col++, index++, s += dy2, t -= dy1, z += dzx) {
        if (s >= 0 && t >= 0 && s + t <= area && z > zBuffer[index]) zBuffer[index] = z;
      }
    }
  }

  function shadeSurface() {
    const pixels = surfacePixels.data;
    pixels.fill(0);
    for (let j = zw + 1; j < zBuffer.length - zw - 1; j++) {
      const z = zBuffer[j];
      if (z <= -2) continue;
      const dx = (zBuffer[j + 1] - zBuffer[j - 1]) * zw * .12;
      const dy = (zBuffer[j + zw] - zBuffer[j - zw]) * zw * .12;
      const brightness = Math.max(0, (.5 + .23 * dx + .48 * dy) / Math.sqrt(1 + dx * dx + dy * dy));
      const shade = .21 + .23 * (z + .65) + .52 * brightness;
      const out = j * 4;
      pixels[out] = 113;
      pixels[out + 1] = 42;
      pixels[out + 2] = 30;
      pixels[out + 3] = Math.round(66 * shade);
    }
    surfaceCtx.putImageData(surfacePixels, 0, 0);
    ctx.drawImage(surface, 0, 0, zw / zs, zh / zs);
  }

  function draw() {
    if (!width || !height) return;
    geometry();
    zBuffer.fill(-2);
    for (let i = 0; i < rings; i += 2) {
      const start = i * sides, next = ((i + 2) % rings) * sides;
      for (let j = 0; j < sides; j += 2) {
        const k = (j + 2) % sides;
        triangle(start + j, next + k, start + k);
        triangle(start + j, next + j, next + k);
      }
    }
    const paths = ink.map(() => new Path2D());
    const stride = width < 520 ? 2 : 1;
    for (let i = 0; i < rings; i += stride) {
      const start = i * sides;
      for (let j = 0; j < sides; j++) {
        const a = start + j, b = start + ((j + 1) % sides);
        const x = Math.round((px[a] + px[b]) * .5 * zs);
        const y = Math.round((py[a] + py[b]) * .5 * zs);
        if ((depth[a] + depth[b]) * .5 < zBuffer[y * zw + x] - .035) continue;
        const value = Math.max(0, Math.min(23, Math.round((light[a] + light[b]) * 11.5)));
        const path = paths[value];
        path.moveTo(px[a], py[a]); path.lineTo(px[b], py[b]);
      }
    }
    ctx.clearRect(0, 0, width, height);
    shadeSurface();
    ctx.lineWidth = Math.max(.66, Math.min(1.35, width / 620));
    ctx.lineCap = "round";
    for (let i = 0; i < paths.length; i++) {
      ctx.strokeStyle = ink[i];
      ctx.stroke(paths[i]);
    }
  }

  function frame(now) {
    raf = 0;
    if (!active || !visible || document.hidden) return;
    if (!last || now - last >= 1000 / 24 - 1) {
      if (last) time += Math.min((now - last) / 1000, .1);
      last = now;
      tiltX += (pointerX - tiltX) * .075;
      tiltY += (pointerY - tiltY) * .075;
      draw();
    }
    raf = requestAnimationFrame(frame);
  }
  function sync() {
    if (raf) cancelAnimationFrame(raf);
    last = 0; raf = 0;
    if (active && visible && !document.hidden) raf = requestAnimationFrame(frame);
    if (button) {
      const action = active ? "Pause animation" : "Play animation";
      button.setAttribute("aria-label", action);
      button.setAttribute("aria-pressed", String(active));
      button.title = action;
      button.dataset.playing = String(active);
    }
  }
  function resize() {
    const box = canvas.getBoundingClientRect();
    const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
    const nextWidth = Math.round(box.width), nextHeight = Math.round(box.height);
    if (!nextWidth || !nextHeight || (nextWidth === width && nextHeight === height && nextDpr === dpr)) return;
    width = nextWidth; height = nextHeight; dpr = nextDpr;
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    zs = Math.min(.85, 420 / width);
    zw = Math.ceil(width * zs) + 1; zh = Math.ceil(height * zs) + 1;
    zBuffer = new Float32Array(zw * zh);
    surface.width = zw; surface.height = zh;
    surfacePixels = surfaceCtx.createImageData(zw, zh);
    draw();
  }
  canvas.addEventListener("pointermove", evt => {
    if (evt.pointerType === "touch" || !active) return;
    const r = canvas.getBoundingClientRect();
    pointerX = 2 * (evt.clientX - r.left) / r.width - 1;
    pointerY = 2 * (evt.clientY - r.top) / r.height - 1;
  });
  canvas.addEventListener("pointerleave", () => { pointerX = 0; pointerY = 0; });
  if (button) button.addEventListener("click", () => { active = !active; sync(); });
  reducedMotion.addEventListener("change", e => { active = !e.matches; sync(); });
  document.addEventListener("visibilitychange", sync);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(canvas);
  }
  new ResizeObserver(resize).observe(canvas);
  resize();
  sync();
})();
