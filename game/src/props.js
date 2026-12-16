// Small canvas drawing primitives shared by every scene painter.
// All coordinates are in the 560 x 420 picture space.

export function skyGradient(ctx, top, middle, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, 420);
  g.addColorStop(0, top);
  g.addColorStop(0.55, middle);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 560, 420);
}

export function disc(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function ring(ctx, x, y, r, stroke, width) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function box(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}

export function roundBox(ctx, x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, stroke, width) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.stroke();
}

export function curve(ctx, x1, y1, cx, cy, x2, y2, stroke, width) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(cx, cy, x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.stroke();
}

// Deterministic pseudo-random stream so both panels share identical
// scatter (stars, snow, plankton) without storing any of it.
export function seeded(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function scatterDots(ctx, seed, count, region, colours, rMin, rMax) {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i += 1) {
    const x = region.x + rnd() * region.w;
    const y = region.y + rnd() * region.h;
    const r = rMin + rnd() * (rMax - rMin);
    disc(ctx, x, y, r, colours[Math.floor(rnd() * colours.length)]);
  }
}

export function lantern(ctx, x, y, r, body, glow) {
  if (glow) {
    const g = ctx.createRadialGradient(x, y, r * 0.2, x, y, r * 2.6);
    g.addColorStop(0, "rgba(255,205,110,0.5)");
    g.addColorStop(1, "rgba(255,205,110,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r * 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ellipse(ctx, x, y, r * 0.82, r, body);
  ctx.strokeStyle = "rgba(90,30,20,0.35)";
  ctx.lineWidth = 1.4;
  for (const k of [-0.45, 0, 0.45]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(r * 0.82 * (1 - Math.abs(k))), r, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  box(ctx, x - r * 0.34, y - r - 4, r * 0.68, 6, "#7a4a21");
  box(ctx, x - r * 0.34, y + r - 2, r * 0.68, 6, "#7a4a21");
  line(ctx, x, y + r + 4, x, y + r + 16, "#e8b34b", 2.4);
  disc(ctx, x, y + r + 19, 3.4, "#e8b34b");
}

export function pineTree(ctx, x, y, h, green, snow) {
  box(ctx, x - 4, y - h * 0.16, 8, h * 0.16, "#5a4030");
  for (let tier = 0; tier < 3; tier += 1) {
    const w = h * (0.52 - tier * 0.12);
    const top = y - h * (0.34 + tier * 0.3);
    tri(ctx, x - w / 2, top + h * 0.34, x + w / 2, top + h * 0.34, x, top, green);
    if (snow) {
      tri(ctx, x - w * 0.22, top + h * 0.15, x + w * 0.22, top + h * 0.15, x, top, "#ffffff");
    }
  }
}

export function palmTree(ctx, x, y, h, lean, leaf) {
  curve(ctx, x, y, x + lean * 0.4, y - h * 0.6, x + lean, y - h, "#8a6238", 9);
  const tx = x + lean;
  const ty = y - h;
  for (let i = 0; i < 7; i += 1) {
    const a = Math.PI * (0.08 + i * 0.14);
    const ex = tx + Math.cos(a) * h * 0.52 * (i < 3.5 ? -1 : 1) * (0.7 + (i % 3) * 0.16);
    const ey = ty - Math.sin(a) * h * 0.2 + h * 0.16;
    curve(ctx, tx, ty, tx + (ex - tx) * 0.55, ty - h * 0.22, ex, ey, leaf, 5);
  }
  disc(ctx, tx - 7, ty + 8, 6, "#6e4f26");
  disc(ctx, tx + 7, ty + 9, 6, "#7d5a2c");
}

export function bird(ctx, x, y, s, colour) {
  curve(ctx, x - s, y, x - s * 0.4, y - s * 0.7, x, y, colour, 2.6);
  curve(ctx, x, y, x + s * 0.4, y - s * 0.7, x + s, y, colour, 2.6);
}

export function fishShape(ctx, x, y, s, body, fin, flip = 1) {
  ellipse(ctx, x, y, s, s * 0.55, body);
  tri(ctx, x - flip * s * 0.9, y, x - flip * s * 1.55, y - s * 0.55, x - flip * s * 1.55, y + s * 0.55, fin);
  disc(ctx, x + flip * s * 0.55, y - s * 0.12, s * 0.11, "#10222e");
  curve(ctx, x + flip * s * 0.1, y - s * 0.45, x + flip * s * 0.3, y, x + flip * s * 0.1, y + s * 0.45, fin, 2.4);
}

export function flower(ctx, x, y, r, petal, centre) {
  for (let i = 0; i < 6; i += 1) {
    const a = (i / 6) * Math.PI * 2;
    ellipse(ctx, x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72, r * 0.55, r * 0.36, petal, a);
  }
  disc(ctx, x, y, r * 0.42, centre);
}

export function cloudPuff(ctx, x, y, s, fill) {
  ellipse(ctx, x, y, s * 1.5, s * 0.62, fill);
  ellipse(ctx, x - s * 0.8, y + s * 0.18, s * 0.9, s * 0.48, fill);
  ellipse(ctx, x + s * 0.85, y + s * 0.16, s * 0.95, s * 0.5, fill);
  ellipse(ctx, x + s * 0.1, y - s * 0.42, s * 0.85, s * 0.55, fill);
}

export function catSilhouette(ctx, x, y, s, fur) {
  ellipse(ctx, x, y, s * 1.05, s * 0.72, fur); // body
  disc(ctx, x + s * 0.85, y - s * 0.62, s * 0.52, fur); // head
  tri(ctx, x + s * 0.5, y - s * 0.95, x + s * 0.72, y - s * 1.45, x + s * 0.92, y - s * 1.0, fur);
  tri(ctx, x + s * 0.95, y - s * 1.0, x + s * 1.18, y - s * 1.42, x + s * 1.3, y - s * 0.9, fur);
  curve(ctx, x - s * 1.0, y + s * 0.2, x - s * 1.7, y - s * 0.4, x - s * 1.45, y - s * 1.25, fur, s * 0.3);
  disc(ctx, x + s * 1.02, y - s * 0.68, s * 0.09, "#ffe9a8");
  disc(ctx, x + s * 0.72, y - s * 0.68, s * 0.09, "#ffe9a8");
}
