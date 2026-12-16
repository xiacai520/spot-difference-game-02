// Scene painters. Each painter draws one picture; when `twin` is true it
// applies that level's differences, so panel A and panel B come from the
// exact same code path and differ only where a difference says so.
import {
  skyGradient, disc, ring, ellipse, box, roundBox, tri, line, curve,
  scatterDots, lantern, pineTree, palmTree, bird, fishShape, flower,
  cloudPuff, catSilhouette,
} from "./props.js";

function paintLanternRow(ctx, twin) {
  skyGradient(ctx, "#1b1440", "#34235e", "#57304f");
  scatterDots(ctx, 1201, 70, { x: 0, y: 0, w: 560, h: 170 }, ["#ffe9b0", "#ffffff", "#b8c8ff"], 0.8, 2.1);
  // Moon, top right. Twin: crescent.
  disc(ctx, 492, 52, 27, "#ffe9a8");
  disc(ctx, 492, 52, 22, "#fff3c4");
  if (twin) disc(ctx, 506, 42, 21, "#241a4e");
  disc(ctx, 484, 46, 4, "#ecd28a");
  disc(ctx, 500, 62, 3, "#ecd28a");
  // Rooftops behind the lane.
  ctx.fillStyle = "#241a4e";
  ctx.beginPath();
  ctx.moveTo(0, 210);
  ctx.lineTo(70, 150); ctx.lineTo(150, 196); ctx.lineTo(230, 138);
  ctx.lineTo(320, 190); ctx.lineTo(410, 142); ctx.lineTo(490, 192);
  ctx.lineTo(560, 152); ctx.lineTo(560, 420); ctx.lineTo(0, 420);
  ctx.closePath(); ctx.fill();
  scatterDots(ctx, 77, 26, { x: 10, y: 176, w: 540, h: 60 }, ["#ffd97a"], 1.6, 2.6);
  // Lane floor with warm pool of light.
  box(ctx, 0, 336, 560, 84, "#3a2450");
  ellipse(ctx, 280, 392, 300, 42, "rgba(255,180,90,0.16)");
  for (let i = 0; i < 9; i += 1) line(ctx, i * 70 - 30, 420, i * 70 + 60, 338, "rgba(0,0,0,0.25)", 3);
  // Lantern strings.
  const strings = [
    { y: 58, sag: 34, items: [[52, "#ff6b5e"], [150, "#ff6b5e"], [248, "#ffc857"], [346, "#3fd0c9"], [402, "#ffc857"]] },
    { y: 118, sag: 30, items: [[96, "#ffc857"], [196, "#3fd0c9"], [296, "#ff8fab"], [396, "#ffc857"], [492, "#ff6b5e"]] },
  ];
  for (const s of strings) {
    curve(ctx, -10, s.y, 280, s.y + s.sag * 2, 570, s.y - 6, "rgba(20,12,40,0.85)", 2.4);
    for (const [x, colour] of s.items) {
      const t = x / 560;
      const y = s.y + Math.sin(t * Math.PI) * s.sag + 16;
      let body = colour;
      if (twin && x === 150) body = "#3fd0c9"; // lantern-teal
      if (twin && x === 402) continue; // lantern-gone
      line(ctx, x, y - 34, x, y - 18, "rgba(20,12,40,0.85)", 2);
      lantern(ctx, x, y, 19, body, true);
    }
  }
  // Left noodle stall.
  box(ctx, 34, 232, 132, 108, "#6b3a2a");
  box(ctx, 26, 218, 148, 18, "#a63d2e");
  for (let i = 0; i < 6; i += 1) box(ctx, 30 + i * 24, 218, 12, 18, i % 2 ? "#f2d5a0" : "#a63d2e");
  box(ctx, 46, 262, 108, 10, "#8a5a34");
  for (let i = 0; i < 4; i += 1) {
    ellipse(ctx, 64 + i * 26, 256, 11, 6, "#f7ead2");
    ellipse(ctx, 64 + i * 26, 253, 9, 4, "#e8a04c");
  }
  // Hanging sign with steam curls (twin: plain).
  roundBox(ctx, 62, 168, 68, 52, 8, "#f2d5a0");
  ring(ctx, 96, 200, 15, "#a63d2e", 3.4);
  ellipse(ctx, 96, 202, 12, 5, "#e8a04c");
  if (!twin) {
    curve(ctx, 86, 188, 80, 178, 88, 170, "#a63d2e", 3);
    curve(ctx, 104, 188, 110, 178, 102, 170, "#a63d2e", 3);
  }
  line(ctx, 76, 168, 70, 148, "#3a2450", 2.4);
  line(ctx, 116, 168, 122, 148, "#3a2450", 2.4);
  // Steamer stack centre-left; twin loses one dumpling on top.
  for (let tier = 0; tier < 3; tier += 1) {
    ellipse(ctx, 206, 322 - tier * 17, 40, 13, tier % 2 ? "#c99a5b" : "#b98847");
    box(ctx, 166, 314 - tier * 17, 80, 9, tier % 2 ? "#b98847" : "#a5763a");
  }
  const dumplings = twin ? [[186, 282], [224, 282]] : [[184, 282], [206, 276], [228, 282]];
  for (const [x, y] of dumplings) {
    ellipse(ctx, x, y, 12, 8, "#fff6e3");
    curve(ctx, x - 9, y - 3, x, y - 11, x + 9, y - 3, "#e3cfa5", 2.4);
  }
  curve(ctx, 196, 262, 188, 246, 198, 234, "rgba(255,255,255,0.55)", 3.4);
  curve(ctx, 220, 262, 228, 246, 218, 234, "rgba(255,255,255,0.45)", 3);
  // Crates and the market cat (twin: cat on the right crate).
  box(ctx, 282, 322, 64, 40, "#8a5a34");
  box(ctx, 352, 322, 64, 40, "#7a4e2c");
  for (const cx of [282, 352]) {
    line(ctx, cx, 322, cx + 64, 362, "rgba(0,0,0,0.3)", 3);
    line(ctx, cx + 64, 322, cx, 362, "rgba(0,0,0,0.3)", 3);
  }
  for (let i = 0; i < 5; i += 1) disc(ctx, 296 + i * 13, 318, 7, i % 2 ? "#ff9d5c" : "#ffb03a");
  catSilhouette(ctx, twin ? 384 : 314, twin ? 306 : 308, 17, "#57407a");
  // Right stall with parasol (twin: violet).
  box(ctx, 428, 262, 104, 78, "#5e3a5e");
  box(ctx, 428, 262, 104, 12, "#7a4a6e");
  for (let i = 0; i < 4; i += 1) {
    roundBox(ctx, 438 + i * 24, 292, 18, 30, 4, ["#3fd0c9", "#ffc857", "#ff8fab", "#9be15d"][i]);
  }
  line(ctx, 452, 262, 452, 196, "#4a3220", 4);
  const parasol = twin ? "#8b5cf6" : "#d64541";
  for (let i = 0; i < 6; i += 1) {
    const a1 = Math.PI + (i / 6) * Math.PI;
    const a2 = Math.PI + ((i + 1) / 6) * Math.PI;
    tri(ctx, 452, 196, 452 + Math.cos(a1) * 66, 238 + Math.sin(a1) * 22,
      452 + Math.cos(a2) * 66, 238 + Math.sin(a2) * 22, i % 2 ? "#f2d5a0" : parasol);
  }
  disc(ctx, 452, 192, 5, "#ffc857");
  // String bulbs across the foreground.
  curve(ctx, -6, 356, 280, 392, 566, 350, "rgba(20,12,40,0.7)", 2);
  for (let i = 0; i < 11; i += 1) {
    const x = 24 + i * 52;
    const y = 364 + Math.sin((x / 560) * Math.PI) * 14;
    disc(ctx, x, y, 4.6, i % 2 ? "#ffd97a" : "#ff9d8a");
  }
}

function paintHarborDawn(ctx, twin) {
  skyGradient(ctx, "#f7b267", "#f4845f", "#7fb5b5");
  // Sun left; twin: smaller, behind cloud.
  disc(ctx, 96, 74, twin ? 24 : 34, "#ffe3a3");
  disc(ctx, 96, 74, twin ? 18 : 27, "#fff3c4");
  if (twin) cloudPuff(ctx, 104, 88, 30, "rgba(250,230,220,0.92)");
  cloudPuff(ctx, 250, 52, 26, "rgba(255,240,225,0.85)");
  cloudPuff(ctx, 420, 40, 20, "rgba(255,240,225,0.75)");
  // Gulls; twin loses one.
  const gulls = [[210, 92, 13], [262, 74, 11], [300, 66, 12], [344, 88, 10], [386, 60, 9]];
  for (const [x, y, s] of gulls) {
    if (twin && x === 300) continue;
    bird(ctx, x, y, s, "#3d4a5c");
  }
  // Sea.
  box(ctx, 0, 238, 560, 182, "#2e7d8c");
  box(ctx, 0, 238, 560, 26, "#3b93a3");
  const rndSeed = 421;
  scatterDots(ctx, rndSeed, 60, { x: 0, y: 252, w: 560, h: 150 }, ["rgba(255,227,163,0.5)", "rgba(255,255,255,0.35)"], 1.2, 2.6);
  for (let i = 0; i < 7; i += 1) {
    curve(ctx, 20 + i * 80, 286 + (i % 3) * 34, 52 + i * 80, 278 + (i % 3) * 34, 84 + i * 80, 286 + (i % 3) * 34, "rgba(255,255,255,0.4)", 2.6);
  }
  // Distant headland + lighthouse right.
  ctx.fillStyle = "#5c6b7a";
  ctx.beginPath();
  ctx.moveTo(408, 248); ctx.lineTo(478, 196); ctx.lineTo(560, 232); ctx.lineTo(560, 252); ctx.lineTo(408, 252);
  ctx.closePath(); ctx.fill();
  const lx = 478;
  for (let band = 0; band < 4; band += 1) {
    const y = 108 + band * 26;
    const w = 30 - band * 1.5;
    let colour = band % 2 ? "#f4f1e6" : "#d64541";
    if (twin && band === 1) colour = "#2e7d8c"; // lighthouse-band
    box(ctx, lx - w / 2, y, w, 26, colour);
  }
  box(ctx, lx - 13, 92, 26, 18, "#33424f");
  disc(ctx, lx, 101, 6.5, "#ffe97a");
  tri(ctx, lx - 18, 92, lx + 18, 92, lx, 74, "#33424f");
  ctx.fillStyle = "rgba(255,233,122,0.22)";
  ctx.beginPath();
  ctx.moveTo(lx - 6, 101); ctx.lineTo(330, 74); ctx.lineTo(330, 128); ctx.closePath(); ctx.fill();
  // Big sailboat centre-left; twin sail has a gold patch.
  line(ctx, 190, 128, 190, 262, "#5a4030", 5);
  tri(ctx, 196, 136, 196, 252, 262, 252, "#f7ead2");
  tri(ctx, 184, 148, 184, 252, 128, 252, "#f2d5a0");
  if (twin) roundBox(ctx, 206, 196, 30, 30, 4, "#e8a04c");
  ctx.fillStyle = "#8a4a34";
  ctx.beginPath();
  ctx.moveTo(116, 262); ctx.lineTo(272, 262); ctx.lineTo(246, 292); ctx.lineTo(142, 292);
  ctx.closePath(); ctx.fill();
  box(ctx, 116, 262, 156, 8, "#a63d2e");
  disc(ctx, 170, 278, 6, "#f7ead2");
  disc(ctx, 200, 278, 6, "#f7ead2");
  disc(ctx, 230, 278, 6, "#f7ead2");
  // Reflection; twin loses the mast line.
  ellipse(ctx, 194, 318, 74, 10, "rgba(247,234,210,0.35)");
  if (!twin) line(ctx, 190, 300, 190, 356, "rgba(247,234,210,0.5)", 4);
  curve(ctx, 140, 366, 194, 356, 252, 366, "rgba(255,227,163,0.55)", 3.4);
  // Small boat + harbour flag (twin: flag reversed).
  line(ctx, 336, 150, 336, 238, "#5a4030", 4);
  tri(ctx, 340, 158, 340, 230, 384, 230, "#bfe3e0");
  ctx.fillStyle = "#2e6b7a";
  ctx.beginPath();
  ctx.moveTo(292, 238); ctx.lineTo(396, 238); ctx.lineTo(376, 262); ctx.lineTo(312, 262);
  ctx.closePath(); ctx.fill();
  if (twin) tri(ctx, 336, 150, 336, 168, 312, 159, "#d64541");
  else tri(ctx, 336, 150, 336, 168, 360, 159, "#d64541");
  // Buoy; twin green.
  ellipse(ctx, 392, 344, 30, 8, "rgba(255,255,255,0.35)");
  tri(ctx, 392, 306, 374, 340, 410, 340, twin ? "#2f9e6e" : "#d64541");
  box(ctx, 380, 324, 24, 8, "#f4f1e6");
  disc(ctx, 392, 302, 5, "#ffe97a");
  // Pier foreground with crates; twin loses one crate.
  box(ctx, 0, 368, 300, 52, "#7a5a3a");
  for (let i = 0; i < 6; i += 1) line(ctx, i * 52, 368, i * 52, 420, "rgba(0,0,0,0.28)", 3);
  box(ctx, 0, 362, 300, 10, "#8a6a44");
  const crates = twin ? [[36, 322], [128, 322]] : [[36, 322], [84, 322], [128, 322]];
  for (const [x, y] of crates) {
    box(ctx, x, y, 42, 40, "#a5763a");
    line(ctx, x, y, x + 42, y + 40, "rgba(0,0,0,0.3)", 3);
    line(ctx, x + 42, y, x, y + 40, "rgba(0,0,0,0.3)", 3);
    fishShape(ctx, x + 21, y - 4, 13, "#bfe3e0", "#7fb5b5");
  }
  // Rope coil + lantern post on pier.
  ring(ctx, 232, 352, 17, "#c99a5b", 5);
  ring(ctx, 232, 352, 9, "#b98847", 4);
  line(ctx, 272, 362, 272, 300, "#4a3826", 5);
  lantern(ctx, 272, 288, 13, "#ffc857", true);
}

function paintGlasshouse(ctx, twin) {
  skyGradient(ctx, "#dff3e4", "#bfe6cf", "#8fceac");
  // Glass dome arcs.
  ctx.strokeStyle = "rgba(70,140,120,0.5)";
  ctx.lineWidth = 3;
  for (const r of [120, 190, 262]) {
    ctx.beginPath();
    ctx.arc(280, 420, r + 90, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
  for (let i = 0; i <= 6; i += 1) {
    const a = Math.PI + (i / 6) * Math.PI;
    line(ctx, 280, 420, 280 + Math.cos(a) * 352, 420 + Math.sin(a) * 352, "rgba(70,140,120,0.35)", 2.4);
  }
  // Amber pane in twin.
  if (twin) {
    ctx.fillStyle = "rgba(245,180,60,0.55)";
    ctx.beginPath();
    ctx.moveTo(368, 96); ctx.lineTo(438, 44); ctx.lineTo(470, 96); ctx.lineTo(404, 128);
    ctx.closePath(); ctx.fill();
  } else {
    ctx.fillStyle = "rgba(255,255,255,0.28)";
    ctx.beginPath();
    ctx.moveTo(368, 96); ctx.lineTo(438, 44); ctx.lineTo(470, 96); ctx.lineTo(404, 128);
    ctx.closePath(); ctx.fill();
  }
  disc(ctx, 96, 64, 26, "#fff3b0");
  // Back foliage mounds.
  for (const [x, y, r, c] of [[70, 300, 86, "#4e9e63"], [210, 322, 96, "#57ab6d"], [380, 316, 92, "#4e9e63"], [510, 300, 84, "#57ab6d"]]) {
    ellipse(ctx, x, y, r, r * 0.72, c);
  }
  scatterDots(ctx, 909, 90, { x: 0, y: 220, w: 560, h: 130 }, ["#6fbf7f", "#3f8a54", "#8fd49a"], 2, 5);
  // Tall palm centre; twin loses a frond (drawn by skipping one arc).
  curve(ctx, 226, 360, 216, 240, 226, 128, "#7a5a38", 10);
  for (let i = 0; i < 8; i += 1) {
    if (twin && i === 2) continue;
    const a = Math.PI * (0.05 + i * 0.13);
    const dir = i < 4 ? -1 : 1;
    const ex = 226 + dir * Math.cos(a) * 104;
    const ey = 128 - Math.sin(a) * 44 + 42;
    curve(ctx, 226, 128, 226 + dir * 52, 84, ex, ey, i % 2 ? "#2f8a54" : "#3fa563", 6);
  }
  disc(ctx, 216, 140, 8, "#8a6238");
  disc(ctx, 236, 142, 8, "#75522e");
  // Side palms.
  palmTree(ctx, 64, 372, 168, 26, "#35935c");
  palmTree(ctx, 508, 378, 150, -30, "#2f8a54");
  // Butterfly; twin orange.
  const bf = twin ? "#f4842c" : "#4a7fd6";
  ellipse(ctx, 128, 118, 15, 10, bf, -0.6);
  ellipse(ctx, 152, 118, 15, 10, bf, 0.6);
  ellipse(ctx, 131, 136, 11, 8, bf, 0.5);
  ellipse(ctx, 149, 136, 11, 8, bf, -0.5);
  ellipse(ctx, 140, 128, 4, 13, "#33424f");
  curve(ctx, 140, 116, 132, 104, 124, 102, "#33424f", 2);
  curve(ctx, 140, 116, 148, 104, 156, 102, "#33424f", 2);
  // Orchid stand right; twin missing one bloom.
  line(ctx, 452, 360, 452, 268, "#5a7a4a", 5);
  curve(ctx, 452, 300, 420, 282, 414, 252, "#5a7a4a", 4);
  curve(ctx, 452, 288, 484, 272, 490, 244, "#5a7a4a", 4);
  flower(ctx, 414, 246, 15, "#e86aa8", "#fff0f6");
  flower(ctx, 490, 238, 15, "#c65fd6", "#fff0f6");
  if (!twin) flower(ctx, 452, 252, 17, "#ff8fab", "#fff6e3");
  ellipse(ctx, 428, 336, 26, 10, "#3fa563", -0.5);
  ellipse(ctx, 478, 340, 26, 10, "#35935c", 0.5);
  roundBox(ctx, 424, 356, 56, 40, 6, "#b45a3c");
  box(ctx, 418, 350, 68, 12, "#c96a48");
  // Pond bottom-left with lily pads and frog (twin: frog moved).
  ellipse(ctx, 128, 372, 118, 38, "#5fb8b0");
  ellipse(ctx, 128, 366, 104, 30, "#79ccc2");
  for (const [x, y] of [[72, 360], [118, 380], [172, 358], [196, 382]]) {
    ellipse(ctx, x, y, 19, 8, "#3fa563");
    tri(ctx, x, y, x + 18, y - 5, x + 18, y + 5, "#79ccc2");
  }
  flower(ctx, 172, 352, 9, "#ffbfd6", "#ffe97a");
  const frogX = twin ? 76 : 118;
  const frogY = twin ? 348 : 336;
  ellipse(ctx, frogX, frogY + 8, 15, 10, "#57ab6d");
  disc(ctx, frogX - 7, frogY - 2, 6, "#57ab6d");
  disc(ctx, frogX + 7, frogY - 2, 6, "#57ab6d");
  disc(ctx, frogX - 7, frogY - 3, 2.6, "#17301e");
  disc(ctx, frogX + 7, frogY - 3, 2.6, "#17301e");
  curve(ctx, frogX - 7, frogY + 8, frogX, frogY + 13, frogX + 7, frogY + 8, "#2f6b3e", 2.2);
  // Plant label signpost; twin leaf glyph differs.
  line(ctx, 282, 330, 282, 282, "#8a6a44", 5);
  roundBox(ctx, 250, 238, 64, 46, 6, "#f7ead2");
  box(ctx, 250, 238, 64, 10, "#57ab6d");
  if (twin) {
    flower(ctx, 282, 266, 11, "#e86aa8", "#ffe97a");
  } else {
    ellipse(ctx, 282, 264, 9, 15, "#3fa563", 0.5);
    line(ctx, 276, 276, 288, 252, "#2f6b3e", 2.2);
  }
  // Watering can; twin copper.
  const can = twin ? "#b87333" : "#4a7fd6";
  roundBox(ctx, 308, 338, 46, 34, 7, can);
  tri(ctx, 354, 346, 382, 330, 384, 342, can);
  disc(ctx, 386, 334, 7, can);
  curve(ctx, 314, 340, 300, 322, 322, 316, can, 5);
  ellipse(ctx, 331, 338, 14, 5, "rgba(0,0,0,0.22)");
  // Mist sprinkler right; twin off.
  line(ctx, 492, 392, 492, 356, "#5a6b7a", 5);
  disc(ctx, 492, 352, 7, "#8aa0b0");
  if (!twin) {
    for (let i = 0; i < 5; i += 1) {
      const a = -Math.PI / 2 + (i - 2) * 0.42;
      curve(ctx, 492, 350, 492 + Math.cos(a) * 26, 350 + Math.sin(a) * 26,
        492 + Math.cos(a) * 44, 356 + Math.sin(a) * 40, "rgba(160,220,235,0.75)", 2.6);
    }
    scatterDots(ctx, 515, 22, { x: 452, y: 312, w: 84, h: 44 }, ["rgba(200,240,250,0.8)"], 1.2, 2.4);
  }
  // Flower bed foreground.
  box(ctx, 0, 398, 560, 22, "#6b4a30");
  for (let i = 0; i < 12; i += 1) {
    const x = 26 + i * 46;
    line(ctx, x, 404, x, 388, "#3fa563", 3);
    flower(ctx, x, 384, 8, ["#ff8fab", "#ffc857", "#c65fd6", "#ff6b5e"][i % 4], "#fff6e3");
  }
}

function paintAlpineVillage(ctx, twin) {
  skyGradient(ctx, "#a8c8e8", "#cfe3f5", "#eef4fb");
  disc(ctx, 506, 54, 24, "#fff3c4");
  cloudPuff(ctx, 180, 48, 24, "rgba(255,255,255,0.9)");
  cloudPuff(ctx, 392, 36, 18, "rgba(255,255,255,0.85)");
  // Peaks.
  tri(ctx, -30, 250, 96, 52, 230, 250, "#7a93b0");
  tri(ctx, 150, 250, 300, 36, 452, 250, "#68839f");
  tri(ctx, 380, 250, 500, 84, 600, 250, "#7a93b0");
  tri(ctx, 62, 108, 96, 52, 132, 110, "#ffffff");
  tri(ctx, 256, 100, 300, 36, 346, 102, "#ffffff");
  tri(ctx, 466, 132, 500, 84, 536, 134, "#ffffff");
  if (twin) { // peak-flag appears
    line(ctx, 84, 84, 84, 52, "#5a4030", 3);
    tri(ctx, 84, 52, 84, 66, 104, 59, "#d64541");
  }
  // Snow field.
  box(ctx, 0, 300, 560, 120, "#f4f8fd");
  ellipse(ctx, 130, 330, 190, 34, "#e8f0fa");
  ellipse(ctx, 440, 344, 200, 38, "#eef4fb");
  // Cable line + car (twin blue).
  line(ctx, 30, 66, 540, 128, "#4a5a6b", 2.6);
  line(ctx, 356, 100, 356, 78, "#4a5a6b", 4);
  roundBox(ctx, 326, 100, 60, 44, 9, twin ? "#3a6fd6" : "#d64541");
  box(ctx, 334, 108, 44, 18, "#dff0fb");
  line(ctx, 349, 108, 349, 126, "#4a5a6b", 2.4);
  line(ctx, 363, 108, 363, 126, "#4a5a6b", 2.4);
  disc(ctx, 356, 92, 6, "#33424f");
  // Chalets.
  const chalet = (x, y, w, wall, roof, litWindows) => {
    box(ctx, x, y, w, 74, wall);
    tri(ctx, x - 12, y + 4, x + w + 12, y + 4, x + w / 2, y - 44, roof);
    tri(ctx, x - 12, y + 4, x + w + 12, y + 4, x + w / 2, y - 44, "rgba(255,255,255,0.0)");
    line(ctx, x - 10, y - 2, x + w / 2, y - 42, "#ffffff", 6);
    line(ctx, x + w + 10, y - 2, x + w / 2, y - 42, "#ffffff", 6);
    roundBox(ctx, x + w / 2 - 11, y + 34, 22, 40, 4, "#5a4030");
    disc(ctx, x + w / 2 + 6, y + 56, 2.6, "#ffc857");
    litWindows.forEach((lit, i) => {
      const wx = x + 14 + i * (w - 40);
      box(ctx, wx, y + 18, 24, 24, lit ? "#ffd97a" : "#3d4a5c");
      line(ctx, wx + 12, y + 18, wx + 12, y + 42, "#5a4030", 2.4);
      line(ctx, wx, y + 30, wx + 24, y + 30, "#5a4030", 2.4);
    });
  };
  chalet(64, 238, 128, "#a5763a", "#7a4a2c", [true, true]);
  // Chimney + smoke curl direction.
  box(ctx, 118, 182, 18, 30, "#8a8f96");
  if (twin) {
    curve(ctx, 127, 178, 106, 160, 118, 140, "rgba(255,255,255,0.9)", 7);
    curve(ctx, 118, 140, 98, 126, 112, 108, "rgba(255,255,255,0.7)", 6);
  } else {
    curve(ctx, 127, 178, 148, 160, 136, 140, "rgba(255,255,255,0.9)", 7);
    curve(ctx, 136, 140, 156, 126, 142, 108, "rgba(255,255,255,0.7)", 6);
  }
  // Middle chalet; twin one window dark (window at ~238,258).
  chalet(196, 240, 116, "#c99a5b", "#8a5a34", [true, !twin]);
  chalet(372, 252, 104, "#a5763a", "#7a4a2c", [true, true]);
  // Pines; twin right pine loses snow cap.
  pineTree(ctx, 34, 344, 120, "#2f6b4a", true);
  pineTree(ctx, 338, 352, 104, "#357a54", true);
  pineTree(ctx, 478, 330, 150, "#2f6b4a", !twin);
  pineTree(ctx, 532, 356, 110, "#357a54", true);
  // Village lamp (twin unlit).
  line(ctx, 312, 356, 312, 300, "#33424f", 5);
  if (!twin) {
    const g = ctx.createRadialGradient(312, 292, 4, 312, 292, 44);
    g.addColorStop(0, "rgba(255,217,122,0.75)");
    g.addColorStop(1, "rgba(255,217,122,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(312, 292, 44, 0, Math.PI * 2); ctx.fill();
  }
  roundBox(ctx, 300, 280, 24, 26, 5, twin ? "#5c6b7a" : "#ffe97a");
  tri(ctx, 296, 280, 328, 280, 312, 266, "#33424f");
  // Sled (twin crimson).
  const sled = twin ? "#c22f3d" : "#a5763a";
  curve(ctx, 128, 372, 168, 384, 214, 368, sled, 6);
  line(ctx, 140, 360, 140, 374, sled, 5);
  line(ctx, 196, 356, 196, 370, sled, 5);
  box(ctx, 132, 348, 76, 10, sled);
  curve(ctx, 208, 352, 232, 340, 244, 352, "#8a5a34", 3);
  // Snowman; twin scarf teal.
  disc(ctx, 420, 362, 30, "#ffffff");
  disc(ctx, 420, 316, 21, "#ffffff");
  disc(ctx, 413, 312, 2.8, "#22303e");
  disc(ctx, 427, 312, 2.8, "#22303e");
  tri(ctx, 420, 318, 420, 324, 438, 321, "#f4842c");
  const scarf = twin ? "#2aa198" : "#d64541";
  box(ctx, 400, 332, 40, 10, scarf);
  box(ctx, 430, 340, 11, 30, scarf);
  line(ctx, 402, 330, 372, 306, "#7a5a38", 4);
  line(ctx, 438, 330, 466, 310, "#7a5a38", 4);
  disc(ctx, 420, 356, 3.2, "#22303e");
  disc(ctx, 420, 370, 3.2, "#22303e");
  // Footprints; twin stops early.
  const steps = twin ? 4 : 8;
  for (let i = 0; i < steps; i += 1) {
    ellipse(ctx, 216 + i * 13, 392 - (i % 2) * 9, 6, 3.4, "#c9d9ec", 0.5);
  }
  scatterDots(ctx, 733, 46, { x: 0, y: 0, w: 560, h: 300 }, ["rgba(255,255,255,0.85)"], 1.2, 2.6);
}

function paintOasisCamp(ctx, twin) {
  skyGradient(ctx, "#f9d976", "#f6b26b", "#e8875a");
  // Sun; twin haze ring.
  if (twin) ring(ctx, 452, 56, 40, "rgba(255,240,200,0.75)", 7);
  disc(ctx, 452, 56, 29, "#fff0b8");
  disc(ctx, 452, 56, 23, "#fff7d6");
  cloudPuff(ctx, 150, 52, 22, "rgba(255,240,220,0.8)");
  // Desert bird joins in twin.
  bird(ctx, 196, 76, 12, "#7a4a2c");
  bird(ctx, 238, 58, 10, "#7a4a2c");
  if (twin) bird(ctx, 96, 84, 13, "#5e3a20");
  // Dunes.
  ctx.fillStyle = "#eebd7d";
  ctx.beginPath();
  ctx.moveTo(0, 268); ctx.quadraticCurveTo(150, 208, 320, 256);
  ctx.quadraticCurveTo(460, 292, 560, 244); ctx.lineTo(560, 420); ctx.lineTo(0, 420);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#e5a95e";
  ctx.beginPath();
  ctx.moveTo(0, 330); ctx.quadraticCurveTo(190, 288, 380, 326);
  ctx.quadraticCurveTo(490, 348, 560, 330); ctx.lineTo(560, 420); ctx.lineTo(0, 420);
  ctx.closePath(); ctx.fill();
  curve(ctx, 30, 300, 160, 268, 300, 298, "rgba(180,110,50,0.45)", 3);
  curve(ctx, 330, 356, 440, 334, 540, 354, "rgba(180,110,50,0.4)", 3);
  // Palms; right palm dates missing in twin.
  palmTree(ctx, 52, 330, 176, 30, "#3f9e5f");
  palmTree(ctx, 500, 336, 196, -26, "#35935c");
  if (!twin) {
    for (let i = 0; i < 7; i += 1) disc(ctx, 468 + (i % 3) * 11, 124 + Math.floor(i / 3) * 11, 5.4, "#e8872c");
  }
  palmTree(ctx, 318, 318, 128, 18, "#47ab6d");
  // Big tent left; twin stripe rust.
  tri(ctx, 66, 312, 234, 312, 150, 196, "#f2e3c2");
  tri(ctx, 150, 196, 234, 312, 186, 312, "#e6d2a8");
  const stripe = twin ? "#c65a2e" : "#2aa198";
  ctx.fillStyle = stripe;
  ctx.beginPath();
  ctx.moveTo(104, 262); ctx.lineTo(196, 262); ctx.lineTo(212, 286); ctx.lineTo(88, 286);
  ctx.closePath(); ctx.fill();
  tri(ctx, 150, 252, 128, 312, 172, 312, "#6b4a30");
  line(ctx, 150, 196, 150, 176, "#6b4a30", 3.4);
  tri(ctx, 150, 176, 150, 190, 172, 183, "#d64541");
  line(ctx, 66, 312, 44, 336, "#8a6a44", 2.6);
  line(ctx, 234, 312, 256, 336, "#8a6a44", 2.6);
  // Small tent right.
  tri(ctx, 428, 330, 528, 330, 478, 252, "#e8d5ae");
  tri(ctx, 478, 292, 462, 330, 494, 330, "#6b4a30");
  ctx.fillStyle = "#d64541";
  ctx.beginPath();
  ctx.moveTo(452, 296); ctx.lineTo(504, 296); ctx.lineTo(514, 312); ctx.lineTo(442, 312);
  ctx.closePath(); ctx.fill();
  // Camel centre-right; twin saddle blanket changes.
  const camel = "#c98d4e";
  ellipse(ctx, 402, 282, 56, 27, camel);
  ellipse(ctx, 382, 252, 24, 17, camel);
  ellipse(ctx, 424, 252, 24, 17, camel);
  curve(ctx, 448, 268, 474, 238, 470, 208, camel, 17);
  ellipse(ctx, 474, 202, 17, 11, camel, -0.4);
  disc(ctx, 480, 198, 3, "#3a2a18");
  tri(ctx, 458, 196, 466, 182, 472, 196, camel);
  for (const lx of [362, 386, 420, 442]) {
    line(ctx, lx, 300, lx + (lx % 2 ? 3 : -3), 348, camel, 10);
    ellipse(ctx, lx + (lx % 2 ? 4 : -4), 350, 9, 4.4, "#b57a3e");
  }
  curve(ctx, 348, 268, 332, 292, 340, 318, camel, 7);
  const blanket = twin ? "#2aa198" : "#c22f5e";
  roundBox(ctx, 378, 232, 52, 34, 7, blanket);
  box(ctx, 378, 246, 52, 7, "#ffc857");
  for (let i = 0; i < 4; i += 1) disc(ctx, 388 + i * 12, 240, 3.2, "#fff6e3");
  // Rug foreground; twin pattern flipped (diamond colours swap sides).
  ctx.fillStyle = "#a63d4e";
  ctx.beginPath();
  ctx.moveTo(128, 352); ctx.lineTo(264, 352); ctx.lineTo(282, 386); ctx.lineTo(110, 386);
  ctx.closePath(); ctx.fill();
  const diaA = twin ? "#ffc857" : "#3fd0c9";
  const diaB = twin ? "#3fd0c9" : "#ffc857";
  for (let i = 0; i < 4; i += 1) {
    const x = 146 + i * 34;
    tri(ctx, x, 356, x + 13, 369, x, 382, i % 2 ? diaA : diaB);
    tri(ctx, x, 356, x - 13, 369, x, 382, i % 2 ? diaB : diaA);
  }
  // Clay jars; twin one loses painted band.
  const jar = (x, y, s, banded) => {
    ellipse(ctx, x, y, s, s * 1.14, "#b45a3c");
    box(ctx, x - s * 0.42, y - s * 1.32, s * 0.84, s * 0.4, "#a34e32");
    if (banded) box(ctx, x - s * 0.96, y - s * 0.16, s * 1.92, s * 0.34, "#f2d5a0");
  };
  jar(262, 356, 17, !twin);
  jar(296, 364, 13, true);
  jar(84, 366, 14, true);
  // Pool bottom centre-right; twin flower opens.
  ellipse(ctx, 368, 384, 108, 30, "#3fa8a0");
  ellipse(ctx, 368, 380, 92, 23, "#5cc4b8");
  curve(ctx, 310, 380, 368, 368, 428, 380, "rgba(255,255,255,0.55)", 3);
  ellipse(ctx, 336, 372, 17, 7, "#3fa563");
  ellipse(ctx, 404, 388, 15, 6.4, "#35935c");
  if (twin) flower(ctx, 336, 364, 10, "#ff8fab", "#ffe97a");
  else disc(ctx, 336, 366, 5.4, "#e86aa8");
  // Camp lantern post left; twin unlit.
  line(ctx, 66, 344, 66, 292, "#5a4030", 5);
  line(ctx, 66, 292, 88, 292, "#5a4030", 4);
  if (!twin) lantern(ctx, 88, 308, 13, "#ffc857", true);
  else lantern(ctx, 88, 308, 13, "#8a8f96", false);
  // Grass tufts.
  for (const gx of [120, 300, 486, 36, 540]) {
    for (let i = -1; i <= 1; i += 1) curve(ctx, gx, 402, gx + i * 7, 384, gx + i * 12, 374, "#7a9e4a", 3);
  }
}

function paintCoralReef(ctx, twin) {
  skyGradient(ctx, "#1a6f8e", "#155e7d", "#0d4260");
  // Light rays.
  ctx.fillStyle = "rgba(190,240,250,0.13)";
  for (const x of [70, 210, 350, 480]) {
    ctx.beginPath();
    ctx.moveTo(x, 0); ctx.lineTo(x + 44, 0); ctx.lineTo(x + 96, 420); ctx.lineTo(x + 18, 420);
    ctx.closePath(); ctx.fill();
  }
  scatterDots(ctx, 2026, 80, { x: 0, y: 0, w: 560, h: 380 }, ["rgba(220,250,255,0.5)", "rgba(255,255,255,0.35)"], 0.9, 2.4);
  // Sandy floor.
  ctx.fillStyle = "#e8d8a8";
  ctx.beginPath();
  ctx.moveTo(0, 372); ctx.quadraticCurveTo(180, 344, 360, 366);
  ctx.quadraticCurveTo(480, 380, 560, 362); ctx.lineTo(560, 420); ctx.lineTo(0, 420);
  ctx.closePath(); ctx.fill();
  // Jellyfish drifts in twin only.
  if (twin) {
    ctx.fillStyle = "rgba(255,170,210,0.85)";
    ctx.beginPath();
    ctx.arc(84, 104, 26, Math.PI, 0);
    ctx.quadraticCurveTo(84, 124, 58, 104);
    ctx.closePath(); ctx.fill();
    for (let i = 0; i < 4; i += 1) {
      curve(ctx, 66 + i * 12, 112, 60 + i * 12, 134, 68 + i * 12, 152, "rgba(255,170,210,0.8)", 3.4);
    }
    disc(ctx, 76, 96, 3.4, "#fff0f6");
    disc(ctx, 92, 92, 2.6, "#fff0f6");
  } else {
    fishShape(ctx, 84, 110, 17, "#ffd97a", "#f4842c");
    fishShape(ctx, 128, 88, 12, "#ff9d8a", "#e86a5e", -1);
  }
  // Diver centre-left; twin tank colour.
  const suit = "#22384a";
  curve(ctx, 196, 150, 226, 128, 258, 140, suit, 17); // torso
  disc(ctx, 268, 142, 14, "#f2c49b");
  ellipse(ctx, 272, 140, 10, 7, "#bfe9f5");
  box(ctx, 262, 132, 20, 5, "#22384a");
  const tank = twin ? "#f4842c" : "#c8d4dc";
  roundBox(ctx, 206, 106, 42, 17, 8, tank);
  box(ctx, 206, 112, 42, 4, "rgba(0,0,0,0.18)");
  curve(ctx, 244, 116, 262, 122, 264, 136, "#33424f", 3.4);
  curve(ctx, 252, 148, 282, 162, 306, 156, suit, 11); // arm
  curve(ctx, 200, 158, 168, 178, 140, 176, suit, 13); // leg
  curve(ctx, 206, 166, 182, 196, 152, 202, suit, 13);
  tri(ctx, 140, 176, 112, 164, 116, 190, "#ffc857");
  tri(ctx, 152, 202, 124, 198, 132, 222, "#ffc857");
  // Bubble trail; twin loses biggest bubble.
  const bubbles = twin ? [[282, 104, 5], [288, 84, 7], [296, 48, 5]] : [[282, 104, 5], [288, 84, 7], [282, 62, 11], [296, 40, 6]];
  for (const [x, y, r] of bubbles) {
    ring(ctx, x, y, r, "rgba(220,250,255,0.85)", 2.2);
    disc(ctx, x - r * 0.35, y - r * 0.35, r * 0.22, "rgba(255,255,255,0.9)");
  }
  // Turtle right; twin shell pattern.
  ellipse(ctx, 392, 158, 58, 38, "#4e9e63");
  ellipse(ctx, 392, 152, 48, 30, twin ? "#7a5a34" : "#5cab72");
  if (twin) {
    for (const [x, y] of [[368, 140], [396, 132], [420, 148], [382, 164], [410, 168]]) {
      ring(ctx, x, y, 10, "#e8d8a8", 3.4);
    }
  } else {
    for (const [x, y] of [[368, 140], [396, 132], [420, 148], [382, 164], [410, 168]]) {
      disc(ctx, x, y, 7, "#3f8a54");
    }
  }
  disc(ctx, 458, 150, 15, "#6fbf7f");
  disc(ctx, 464, 146, 3, "#17301e");
  curve(ctx, 458, 156, 466, 160, 472, 154, "#2f6b3e", 2.4);
  ellipse(ctx, 352, 192, 22, 10, "#6fbf7f", 0.7);
  ellipse(ctx, 432, 194, 22, 10, "#6fbf7f", -0.7);
  ellipse(ctx, 340, 128, 18, 9, "#57ab6d", -0.6);
  // Fish school.
  fishShape(ctx, 120, 196, 15, "#ffd97a", "#f4842c");
  fishShape(ctx, 168, 222, 12, "#ff9d8a", "#e86a5e");
  fishShape(ctx, 486, 96, 13, "#9be1f5", "#4a9fd6", -1);
  fishShape(ctx, 440, 70, 10, "#ffd97a", "#f4842c", -1);
  // Anemone + clownfish (twin one missing).
  for (let i = 0; i < 9; i += 1) {
    const x = 112 + i * 10;
    curve(ctx, x, 318, x + (i % 2 ? 8 : -8), 288, x + (i % 2 ? 12 : -12), 268, "#e86aa8", 6);
    disc(ctx, x + (i % 2 ? 12 : -12), 266, 4.4, "#ffbfd6");
  }
  ellipse(ctx, 150, 322, 52, 16, "#c65a8a");
  fishShape(ctx, 128, 258, 14, "#f4842c", "#ffffff");
  if (!twin) fishShape(ctx, 172, 268, 12, "#f4842c", "#ffffff", -1);
  // Coral garden.
  const coralBranch = (x, y, s, colour) => {
    curve(ctx, x, y, x - s * 0.3, y - s * 0.6, x - s * 0.55, y - s, colour, 7);
    curve(ctx, x, y, x + s * 0.1, y - s * 0.7, x + s * 0.05, y - s * 1.2, colour, 7);
    curve(ctx, x, y, x + s * 0.4, y - s * 0.55, x + s * 0.65, y - s * 0.9, colour, 7);
    disc(ctx, x - s * 0.55, y - s, 5, colour);
    disc(ctx, x + s * 0.05, y - s * 1.2, 5, colour);
    disc(ctx, x + s * 0.65, y - s * 0.9, 5, colour);
  };
  coralBranch(238, 386, 44, "#ff8a7a");
  coralBranch(66, 398, 34, "#ffb03a");
  // Coral fan right; twin gold.
  const fan = twin ? "#e8a04c" : "#9b6dd6";
  ctx.fillStyle = fan;
  ctx.beginPath();
  ctx.moveTo(478, 356);
  ctx.quadraticCurveTo(424, 300, 440, 252);
  ctx.quadraticCurveTo(478, 228, 516, 252);
  ctx.quadraticCurveTo(532, 300, 478, 356);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.4)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i += 1) {
    curve(ctx, 478, 352, 452 + i * 11, 300, 444 + i * 14, 254, "rgba(255,255,255,0.4)", 2);
  }
  // Seahorse; twin faces other way.
  const shDir = twin ? -1 : 1;
  curve(ctx, 330, 268, 330 + shDir * 22, 292, 330, 316, "#e8a04c", 13);
  curve(ctx, 330, 316, 330 - shDir * 20, 332, 330 + shDir * 4, 340, "#e8a04c", 9);
  disc(ctx, 330 + shDir * 8, 264, 11, "#f0b45e");
  line(ctx, 330 + shDir * 16, 266, 330 + shDir * 30, 270, "#f0b45e", 6);
  disc(ctx, 330 + shDir * 10, 260, 2.8, "#17301e");
  tri(ctx, 322, 282, 306, 272, 310, 294, "#f4842c");
  for (let i = 0; i < 4; i += 1) line(ctx, 322, 282 + i * 12, 340, 282 + i * 12, "rgba(140,80,20,0.5)", 2.6);
  // Starfish; twin pink.
  const star = twin ? "#ff8fab" : "#f4842c";
  ctx.fillStyle = star;
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const a = -Math.PI / 2 + (i / 10) * Math.PI * 2;
    const r = i % 2 ? 11 : 26;
    const x = 96 + Math.cos(a) * r;
    const y = 366 + Math.sin(a) * r * 0.82;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath(); ctx.fill();
  disc(ctx, 96, 366, 4.4, "#fff0d6");
  // Ray on sand; twin spotted.
  ellipse(ctx, 250, 362, 58, 19, "#8aa0b0");
  tri(ctx, 196, 362, 150, 348, 158, 372, "#7a93a5");
  tri(ctx, 304, 362, 348, 348, 342, 372, "#7a93a5");
  curve(ctx, 306, 366, 344, 378, 376, 372, "#7a93a5", 4);
  disc(ctx, 232, 356, 3.4, "#22303e");
  disc(ctx, 252, 354, 3.4, "#22303e");
  if (twin) {
    for (const [x, y] of [[216, 364], [246, 368], [276, 362], [262, 356]]) disc(ctx, x, y, 4.6, "#e8f0f5");
  }
  // Anchor bottom-right; twin rope gone.
  line(ctx, 452, 348, 452, 404, "#5c6b7a", 8);
  ring(ctx, 452, 342, 10, "#5c6b7a", 5);
  line(ctx, 426, 362, 478, 362, "#5c6b7a", 7);
  curve(ctx, 420, 386, 452, 416, 484, 386, "#5c6b7a", 8);
  tri(ctx, 420, 386, 406, 372, 428, 368, "#5c6b7a");
  tri(ctx, 484, 386, 498, 372, 476, 368, "#5c6b7a");
  if (!twin) curve(ctx, 452, 342, 424, 322, 398, 336, "#c99a5b", 4.4);
  // Seaweed.
  for (const gx of [36, 196, 528]) {
    curve(ctx, gx, 404, gx - 12, 362, gx + 6, 322, "#2f9e6e", 7);
    curve(ctx, gx + 14, 404, gx + 26, 368, gx + 12, 338, "#3fa563", 6);
  }
}

const PAINTERS = {
  "lantern-row": paintLanternRow,
  "harbor-dawn": paintHarborDawn,
  glasshouse: paintGlasshouse,
  "alpine-village": paintAlpineVillage,
  "oasis-camp": paintOasisCamp,
  "coral-reef": paintCoralReef,
};

export function paintScene(ctx, level, twin) {
  const painter = PAINTERS[level.id] || paintLanternRow;
  ctx.save();
  painter(ctx, twin);
  ctx.restore();
}

// Soft vignette + inner frame so both panels read as finished pictures.
export function finishPicture(ctx) {
  const g = ctx.createRadialGradient(280, 200, 180, 280, 210, 420);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(1, "rgba(10,6,24,0.22)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 560, 420);
  ctx.strokeStyle = "rgba(255,255,255,0.16)";
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, 557, 417);
}
