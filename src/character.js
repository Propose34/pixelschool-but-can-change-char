"use strict";
// Character palettes and layered renderer. Requires pixels.js only.
const skins = [
  "ffe4c9 fbcaa6 dc9075 fff4df",
  "ffd39d f1aa75 c7735e ffe6bc",
  "e8a066 cd784c a35242 ffc282",
  "bf724a 9c503d 813637 e89565",
  "864539 64303a 532535 b56849",
].map((s) => s.split(" "));
const hairs = [
  "482837 754033 9d5e3c d68c52",
  "4b223b 913648 ca5248 f3925b",
  "2a203a 473052 6e4a80 ab7fa7",
  "713b3a b6673d eb9c4a ffd678",
  "35264b 5a4f88 8e86bd cbb9ef",
].map((s) => s.split(" "));
const suits = [
  "352644 484779 616ba3 929ade",
  "173345 245060 36857c 7ecbb1",
  "572239 842349 c74a62 ff9793",
  "28335c 3b5181 588ec2 9cdbf1",
  "4c3241 784537 b9733f f5ae63",
].map((s) => s.split(" "));
const hairList = [
  "ปัดข้าง",
  "มวยคู่",
  "ยาวแสกข้าง",
  "เปียคู่",
  "สั้นหยักศก",
  "บ๊อบหน้าม้า",
  "หางม้าสูง",
  "แสกกลาง",
  "พิกซี่คัต",
  "ลอนฟู",
  "ทวินเทล",
  "เปียข้าง",
  "ผมยาวลอนคลื่น",
  "มวยสูง",
  "วูล์ฟคัต",
  "บ๊อบเฉียง",
  "สั้นตั้ง",
  "ผมยาวเจ้าหญิง",
  "มัดครึ่งหัว",
  "ลอนเกลียวคู่",
  "มวยต่ำคู่",
  "ทูบล็อก",
  "เปียคาดผม",
  "แกละสั้น",
  "ยาวติดโบ",
];
hairs.push(
  ...[
    "17162e 28243e 474663 79698c",
    "745467 b19ca3 e1ced0 fff8ea",
    "1a3847 266672 50aaa0 9be6be",
    "833453 c55a80 f49caa ffe3bc",
    "322449 354d97 6383d3 b2ccfe",
  ].map((s) => s.split(" ")),
);
const hairDefault = [0, 1, 2, 3, 4, 5, 8, 6, 7, 0, 4, 1, 9, 5, 0, 8, 3, 2, 6, 1, 7, 5, 3, 9, 4];
suits.push(
  ...[
    "462541 9d4850 df6957 ffbe84",
    "29365c 3a5d97 6898c9 c5ecf7",
    "403049 714d76 bb78a2 f2bbcf",
    "19343a 267063 56ab81 b3e7ab",
    "5a3343 bd673b eea33e ffe28f",
    "362044 653a86 9e60cb dbabf4",
    "432d49 a37265 f1cfa4 fff8e5",
  ].map((s) => s.split(" ")),
);
const legs = [
  "3a293f 594059 866573",
  "193153 395e91 7ca8d7",
  "754547 c68e64 f1c593",
  "633749 b64d69 ff9a93",
  "264445 488069 8ac18a",
  "494168 7667a6 c1abee",
  "704934 b77539 f9bf59",
  "87596a d4a8a4 fff0d9",
  "183048 286575 76cfd3",
  "30243e 44325d 9a64bd",
].map((s) => s.split(" "));
const base = () => ({ skin: 1, hair: 0, tint: 0, suit: 0, pants: 1, hat: true, glasses: false });

// Feet anchor. Direction: front, left, right, back. Phase -1 for idle or 0..7 for walking.
function witch(g, x, y, o, dir = 0, phase = -1, sitting = false, bob = 0) {
  c = g;
  c.save();
  c.translate(Math.round(x), Math.round(y) - 63);
  mirror = dir === 1;
  const side = dir === 1 || dir === 2,
    back = dir === 3,
    walk = phase >= 0 && !sitting,
    f = walk ? Math.floor(phase) % 8 : 0;
  const [skin, shade, blush, shine] = skins[o.skin],
    [hd, hm, hl, hi] = hairs[o.tint ?? hairDefault[o.hair]],
    [a, b, l, t] = suits[o.suit],
    n = o.hair,
    q = o.suit;
  const ink = "301d33",
    gold = "d68a40",
    mid = "ffbf55",
    sun = "ffe58d",
    silk = "fff0ce";
  const swing = [0, 2, 4, 2, 0, -2, -4, -2][f],
    up = walk ? [0, -1, 0, 1, 0, -1, 0, 1][f] : sitting ? 0 : bob;
  function both(fn) {
    for (let k of [-1, 1]) fn(k);
  }
  const p = o.pants ?? 0,
    [pd, pm, ph] = legs[p];
  const wide = [2, 5, 7, 9].includes(p),
    short = p === 3 || p === 6;
  both((k) => {
    let j = (f + (k === 1 ? 0 : 4)) % 8,
      u = side ? (walk ? [0, 3, 6, 3, 0, -3, -6, -3][j] : k) : k * 4,
      v = 62 - (walk ? [3, 2, 0, 0, 0, 0, 0, 2][j] : 0);
    let root = side ? 0 : k * 4;
    if (sitting) {
      u = side ? 9 : k * 5;
      v = 59;
      rect(side ? 0 : u - 4, 47, side ? 13 : 9, 8, ink, pd, pm);
    }
    let w = wide ? 4 : 3;
    poly(ink, root - 4, 46, root + 4, 46, u + w, v - 2, u - w, v - 2);
    poly(pd, root - 3, 47, root + 3, 47, u + w - 1, v - 3, u - w + 1, v - 3);
    for (let yy = 48; yy <= v - 4; yy++) {
      let xx = Math.round(root + ((u - root) * (yy - 48)) / (v - 4 - 48));
      r(xx - w + 1, yy, w * 2 - 3, 1, pm);
      r(xx - w + 2, yy, 1, 1, ph);
      if (short && yy > v - 9) r(xx - 2, yy, 5, 1, p === 3 ? skin : silk);
    }
    if (p === 1 || p === 7) r(u - w + 1, v - 6, w * 2 - 1, 2, ph);
    if (p === 4) rect(side ? Math.round(u * 0.4) - 2 : u + (k < 0 ? -4 : 0), v - 11, 5, 5, pd, pm, ph);
    if (p === 5) {
      r(u - 3, v - 8, 7, 2, pd);
      r(u - 3, v - 7, 7, 1, sun);
    }
    if (p === 8) line(root + k * 2, 49, u + k * 2, v - 5, sun);
    if (p === 9) gem(side ? Math.round(u * 0.65) : u, v - 8, 2, "b173df", sun);
    if (short) r(u - 3, v - 9, 7, 1, ph);
    let z = side ? 2 : 0;
    rect(u - 3 + z, v - 4, 7, 4, ink, "42263b");
    r(u - 2 + z, v, 5, 1, ink);
    r(u - 2 + z, v - 3, 4, 1, "865049");
    r(u - 2 + z, v - 3, 2, 1, "c78953");
  });
  c.translate(0, up);
  // Back silhouettes. Coordinates are local to the head.
  const flutter = walk ? Math.round(swing * 0.35) : 0;
  function tuft(xx, yy, rx, ry) {
    oval(xx, yy, rx, ry, ink);
    oval(xx, yy - 1, rx - 1, ry - 1, hd);
    oval(xx - 1, yy - 2, Math.max(1, rx - 2), Math.max(1, ry - 2), hm);
    line(xx - rx + 2, yy - 2, xx - 1, yy - ry + 1, hl);
    r(xx - 2, yy - ry + 2, 2, 1, hi);
  }
  function bow(xx, yy) {
    both((k) => {
      poly(ink, xx, yy, xx + k * 5, yy - 3, xx + k * 5, yy + 3);
      poly("dc4963", xx, yy, xx + k * 4, yy - 2, xx + k * 4, yy + 2);
      r(xx + k * 3, yy - 1, 1, 1, "ffabb0");
    });
    gem(xx, yy, 2, gold, sun);
  }
  function plait(u, sy, len, k) {
    for (let i = 0; i < len; i++) {
      let dx = u + k * (i % 2);
      tuft(dx, sy + i * 3, 4 - Math.floor(i / 5), 4);
      line(dx - 2, sy + i * 3 - 1, dx + 1, sy + i * 3 + 1, hl);
    }
    let yy = sy + len * 3;
    poly(hd, u - 1, yy - 2, u + 2, yy - 1, u + 3, yy + 4, u - 2, yy + 3);
    r(u - 2, yy - 1, 5, 2, mid);
  }
  function mane(k) {
    let u = side ? -11 : 11 * k;
    if ([5, 7, 12, 14, 15, 17, 18, 22, 24].includes(n)) {
      let end = { 5: 33, 7: 37, 12: 49, 14: 40, 15: k === 1 ? 29 : 39, 17: 48, 18: 43, 22: 39, 24: 46 }[n];
      let ww = side ? 6 : 5,
        dx = flutter + (n === 14 ? 3 * k : 0);
      poly(ink, u - ww, 22, u + ww, 22, u + ww + dx, end - 2, u + dx, end, u - ww + dx, end - 2);
      poly(
        hd,
        u - ww + 1,
        22,
        u + ww - 1,
        22,
        u + ww - 1 + dx,
        end - 3,
        u + dx,
        end - 1,
        u - ww + 1 + dx,
        end - 3,
      );
      line(u, 23, u + dx, end - 4, hm);
      line(u + k * 2, 25, u + k * 2 + dx, end - 6, hl);
      if (n === 12 || n === 22 || n === 24)
        for (let j = 0; j < Math.floor((end - 23) / 5); j++)
          tuft(u + k * (j % 2 ? 3 : 1) + flutter, 26 + j * 5, 5, 6);
      if (n === 14)
        for (let j = 0; j < 3; j++) poly(hd, u, 23 + j * 4, u + k * 5, 23 + j * 4, u + k * 8, 28 + j * 4);
    }
    if (n === 6) {
      if (back || k === 1) return;
      let z = side ? -13 : -11;
      tuft(z, 17, 6, 7);
      tuft(z + k * 3, 22, 5, 8);
      tuft(z + k * 4 + flutter, 29, 4, 8);
      line(z + k * 3, 25, z + k * 4 + flutter, 33, hl);
    }
    if (n === 10 || n === 19 || n === 23) {
      const z = side ? -13 : k * 14;
      if (n === 10) {
        tuft(z + k * 2, 26, 5, 9);
        tuft(z + k * 3 + flutter, 37, 4, 9);
        line(z + k * 2, 26, z + k * 3 + flutter, 40, hl);
      }
      if (n === 19)
        for (let j = 0; j < 5; j++)
          tuft(z + k * ((j % 2) + 2) + flutter, 24 + j * 5, 5 - Math.floor(j / 3), 5);
      if (n === 23) {
        tuft(z + k * 2, 25, 6, 6);
        poly(hd, z, 26, z + k * 7, 24, z + k * 6, 32);
      }
      bow(z, 21);
    }
    if (n === 11 && k === -1) plait(side ? -14 : -15, 29, 6, -1);
    if (n === 20) tuft(side ? -11 : 13 * k, 31, 7, 6);
  }
  if (n >= 5) {
    if (side) mane(-1);
    else both(mane);
  }
  if (n === 9)
    for (let i = 0; i < 14; i++)
      tuft(Math.round(13 * Math.cos(i * 0.45)), Math.round(20 + 10 * Math.sin(i * 0.45)), 6, 6);
  if (!o.hat) {
    if (n === 13) {
      tuft(0, 11, 8, 7);
      bow(0, 14);
    }
    if (n === 18) tuft(0, 13, 6, 7);
    if (n === 16 || n === 14 || n === 8) {
      for (let i = -12; i <= 10; i += 5) {
        let tip = (n === 16 ? 4 : n === 8 ? 10 : 8) + Math.round(Math.abs(i) / 3);
        poly(ink, i - 3, 22, i + 4, tip, i + 6, 21);
        poly(hm, i - 2, 21, i + 4, tip + 2, i + 5, 21);
        line(i, 17, i + 3, tip + 4, hl);
      }
    }
  }

  if (n === 2 || n === 3)
    both((k) => {
      let u = side ? -10 : k * 11;
      oval(u, 32, 5, 14, ink);
      oval(u, 32, 4, 13, hd);
      oval(u - 1, 31, 2, 12, hm);
      line(u - 2, 30, u - 2, 40, hl);
      if (n === 3) {
        for (let j = 0; j < 5; j++) {
          oval(u, 32 + j * 3, 3, 2, hm);
          line(u - 2, 31 + j * 3, u, 33 + j * 3, hl);
        }
        r(u - 2, 44, 5, 2, b);
      }
    });
  function sleeve(k) {
    let sx = side ? -1 : 8 * k,
      ex = side ? (sitting ? 7 : -swing) : k * (sitting ? 6 : 10),
      ey = sitting ? 47 : 48 + Math.round(k * swing * 0.5);
    oval(ex, ey, 4, 4, ink);
    oval(ex, ey, 3, 3, blush);
    oval(ex, ey - 1, 3, 3, shade);
    oval(ex, ey - 1, 2, 2, skin);
    r(ex - 1, ey - 2, 2, 1, shine);
    poly(
      ink,
      sx - 3,
      37,
      sx + 3,
      37,
      ex + 4,
      ey - 6,
      ex + 4,
      ey - 2,
      ex,
      ey - 1,
      ex - 4,
      ey - 2,
      ex - 4,
      ey - 6,
    );
    poly(b, sx - 2, 38, sx + 2, 38, ex + 3, ey - 5, ex - 3, ey - 4);
    line(sx - 1, 39, ex - 2, ey - 6, l);
    for (let i = -3; i <= 3; i++) {
      let v = ey - 5 + Math.round(i * k * 0.35);
      r(ex + i, v, 1, 3, gold);
      r(ex + i, v, 1, 2, mid);
      r(ex + i, v, 1, 1, sun);
    }
  }
  if (!side && !sitting) both(sleeve);
  if (q < 5) {
    const m = sitting ? 51 : q === 1 || q === 4 ? 51 : 56,
      w = q === 2 ? 13 : 10;
    poly(ink, -5, 32, 5, 32, 9, 37, 8, 45, w, m - 3, w - 3, m, -7, m, -w, m - 3, -8, 45, -9, 37);
    poly(a, -5, 33, 5, 33, 8, 37, 7, 45, w - 1, m - 3, 7, m - 1, -7, m - 1, -w + 1, m - 3, -7, 45, -8, 37);
    both((k) => {
      poly(b, k * 2, 39, k * 7, 37, k * 6, 45, k * (w - 2), m - 4, k * 5, m - 2, k * 2, m - 2);
      poly(l, k * 3, 44, k * 5, 41, k * 5, 46, k * 7, m - 5, k * 4, m - 5);
      line(k * 4, 46, k * 5, m - 6, t);
      if (q === 0) {
        r(k * 6, 49, 1, 2, sun);
        r(k * 5, 50, 3, 1, mid);
      }
      line(k * 3, m - 2, k * 7, m - 2, gold);
      line(k * 3, m - 3, k * 7, m - 3, mid);
      line(k * 7, m - 3, k * (w - 1), m - 5, mid);
      if (!back && !side) {
        line(k, 42, k * 2, m - 2, gold);
        line(k * 2, 42, k * 3, m - 3, sun);
        r(k * 6 - 1, m - 6, 2, 1, sun);
      }
    });
    if (!side && !back) {
      poly(silk, -5, 35, 5, 35, 0, 42);
      r(0, 36, 1, 5, "d49279");
      r(-2, 36, 5, 1, silk);
    }
    if (q === 1 || q === 4) {
      rect(-7, 45, 15, 4, ink, "79453c");
      r(-2, 45, 5, 4, Y);
      r(-1, 46, 3, 2, ink);
      rect(-7, 47, 6, 5, ink, "b96b41");
    }
    if (q === 2) {
      r(-7, 46, 15, 2, silk);
      for (let j = -8; j <= 8; j += 4) r(j, m - 4, 2, 1, W);
    }
    // Folded collar
    if (side) {
      poly(ink, -10, 34, -7, 38, 6, 43, 10, 38, 7, 34);
      poly(l, -8, 35, -6, 37, 5, 41, 8, 38, 6, 35);
      line(-7, 37, 5, 41, mid);
    } else {
      both((k) => {
        poly(ink, k * 2, 35, k * 7, 32, k * 10, 37, 0, 44, 0, 40);
        poly(l, k * 3, 36, k * 7, 33, k * 9, 37, 0, 42, k * 2, 38);
        line(k * 8, 36, k * 2, 40, t);
        line(k * 9, 37, 0, 43, gold);
        line(k * 8, 37, 0, 42, sun);
      });
      gem(0, 42, 2, gold, sun);
    }
    if (q === 3) {
      rect(-8, 36, 17, 5, a, "87c6e9", W);
      r(-6, 41, 4, 9, "92c9ea");
      r(-6, 47, 4, 1, W);
    }
  }
  if (q >= 5) {
    // Short tops leave the trouser legs free. Necklines and buttons turn with the torso.
    poly(ink, -6, 33, 6, 33, 9, 37, 8, 47, 7, 49, -7, 49, -8, 47, -9, 37);
    poly(b, -6, 34, 6, 34, 8, 37, 7, 47, -7, 47, -8, 37);
    r(-6, 38, 12, 9, l);
    r(-6, 38, 2, 7, t);
    r(5, 37, 2, 9, b);
    r(-7, 47, 15, 1, a);
    if (q === 5) {
      r(-7, 45, 15, 2, silk);
      r(-2, 37, 5, 10, silk);
      both((k) => {
        line(k * 7, 36, k * 2, 42, a);
        line(k * 6, 36, k, 42, mid);
      });
    }
    if (q === 6) {
      for (let j = 0; j < 3; j++) r(-7, 39 + j * 3, 15, 1, silk);
      poly(a, -7, 34, 7, 34, 0, 41);
      if (!back) gem(0, 40, 3, "d45257", mid);
    }
    if (q === 7) {
      r(-7, 45, 15, 2, b);
      if (!back) {
        both((k) => {
          poly(a, 0, 38, k * 5, 35, k * 5, 41);
          poly("ec6c99", 0, 38, k * 4, 36, k * 4, 40);
        });
        gem(0, 38, 2, G, W);
        r(-1, 41, 2, 4, silk);
      }
    }
    if (q === 8) {
      oval(0, 36, 10, 5, a);
      oval(0, 36, 9, 4, b);
      line(-6, 38, 0, 40, t);
      line(0, 40, 6, 38, t);
      if (!back) rect(-4, 43, 9, 4, b, l);
    }
    if (q === 9) {
      r(-6, 37, 13, 9, "ffce68");
      for (let j = 38; j < 47; j += 3) r(-6, j, 13, 1, l);
      r(-7, 46, 15, 2, b);
    }
    if (q === 10) {
      both((k) => {
        poly(a, k * 9, 34, k * 5, 40, 0, 43, 0, 37);
        line(k * 9, 34, k * 3, 40, sun);
        r(k * 4, 43, 1, 2, Y);
      });
      gem(0, 40, 3, G, sun);
    }
    if (q === 11) {
      r(-7, 36, 15, 10, silk);
      r(-7, 46, 15, 2, "734555");
      if (!back) {
        poly("924357", -3, 36, 3, 36, 1, 39, 2, 43, 0, 45, -2, 43, -1, 39);
        both((k) => {
          line(k * 5, 36, k * 2, 40, "bc785b");
          r(k * 4, 42, 2, 1, gold);
        });
      }
    }
    if (!back && !side && [5, 9, 10].includes(q)) for (let j = 0; j < 3; j++) r(0, 39 + j * 3, 1, 1, a);
  }
  if (side) sleeve(1);
  else if (sitting) both(sleeve);
  // Head, cheek shading, bangs
  if (n === 1)
    both((k) => {
      if (!side || k === -1) tuft(k * 12, 17, 6, 6);
    });
  oval(0, 23, 14, 11, ink);
  oval(0, 23, 13, 10, hd);
  oval(0, 21, 12, 9, hm);
  oval(-2, 19, 9, 6, hl);
  if (!back) {
    let u = side ? 4 : 0;
    oval(u, 27, side ? 9 : 11, 9, ink);
    oval(u, 27, side ? 8 : 10, 8, blush);
    oval(u, 27, side ? 8 : 10, 7, shade);
    oval(u, 28, side ? 7 : 9, 6, skin);
    r(u - 3, 33, 7, 1, shade);
    if (side) {
      r(12, 28, 3, 2, ink);
      r(12, 28, 2, 1, skin);
    }
    for (let v of side ? [8] : [-4, 4]) {
      r(v - 2, 30, 4, 1, blush);
      r(v - 1, 30, 2, 1, shade);
      r(v - 1, 25, 3, 5, ink);
      r(v, 24, 1, 1, hd);
      r(v, 29, 1, 1, hd);
      r(v - 1, 28, 1, 1, "7e4342");
      r(v - 1, 25, 1, 1, "fff2d3");
      if (o.glasses) {
        both((k) => {
          r(v - 2, 27 + k * 4, 5, 1, D);
          r(v + k * 4, 25, 1, 5, D);
          r(v + k * 3, 24, 1, 1, D);
          r(v + k * 3, 30, 1, 1, D);
        });
        r(v - 3, 25, 1, 2, W);
      }
    }
    if (o.glasses) r(side ? -2 : -1, 26, side ? 6 : 3, 1, ink);
    r(side ? 10 : -1, 31, side ? 2 : 3, 1, o.skin > 2 ? "512430" : "a8544d");
    if (side) {
      oval(-1, 28, 3, 3, hd);
      oval(-1, 28, 2, 2, skin);
      r(-1, 30, 1, 2, Y);
    }
  } else {
    oval(0, 25, 13, 9, hd);
    oval(-1, 23, 11, 9, hm);
    for (let i = -9; i < 10; i += 4) line(i, 22, i + 1, 27, hl);
    for (let i = -9; i <= 9; i += 6) poly(hd, i - 2, 28, i + 3, 28, i + 1, 34);
    if (n === 4) {
      oval(0, 31, 6, 5, ink);
      oval(0, 31, 5, 4, hm);
      oval(-1, 30, 3, 2, hl);
    }
  }
  if (!back) {
    if (side) {
      poly(hd, -13, 25, -9, 17, 4, 15, 10, 20, 1, 28, -4, 27, -5, 33, -12, 31);
      poly(hm, -12, 23, -7, 16, 6, 17, 0, 25, -6, 27, -9, 30);
      line(-10, 22, -3, 19, hl);
      line(-10, 24, -5, 22, hl);
    } else
      both((k) => {
        let end = n === 4 ? 28 : n === 2 ? 38 : 32;
        poly(ink, k * 6, 17, k * 14, 20, k * 13, 28, k * 9, end, k * 8, 29, k * 9, 25, k * 4, 21);
        poly(hd, k * 6, 18, k * 13, 20, k * 12, 28, k * 10, end - 1, k * 9, 29, k * 10, 24, k * 5, 21);
        line(k * 7, 20, k * 11, 25, hm);
        line(k * 11, 26, k * 10, 29, hl);
      });
    c.translate(side ? (mirror ? -3 : 3) : 0, 0);
    if (n === 0 || n === 2) {
      poly(hd, -12, 21, -6, 15, 6, 16, 10, 23, 5, 22, 2, 19, -3, 23, -6, 24, -10, 27, -11, 29);
      poly(hm, -11, 21, -5, 15, 6, 16, 9, 22, 4, 20, 2, 18, -4, 22, -8, 23, -11, 26);
      line(-10, 23, -6, 19, hl);
      line(-6, 19, -1, 17, hl);
      line(-7, 22, -4, 20, hi);
      line(3, 18, 7, 21, hl);
    }
    if (n === 1 || n === 3)
      for (let i = -8; i <= 8; i += 4) {
        let z = 22 + Math.abs(i) / 4;
        r(i - 2, 18, 5, z - 17, hd);
        r(i - 2, 18, 4, z - 18, hm);
        r(i - 1, 19, 2, 2, hl);
      }
    if (n === 4)
      for (let j = -9; j < 10; j += 5) {
        oval(j, 19, 4, 4, hd);
        oval(j, 18, 4, 4, hm);
        r(j - 2, 16, 3, 2, hl);
      }
    if (n >= 5) {
      if ([5, 10, 17, 19, 23].includes(n)) {
        for (let j = -9; j <= 9; j += 3) {
          let end = {
            5: 22,
            10: 22 - Math.abs(j) / 3,
            17: 21,
            19: 19 + Math.abs(j) / 3,
            23: 22 - (j % 2 ? 2 : 0),
          }[n];
          r(j - 1, 16, 3, end - 15, hd);
          r(j - 1, 16, 3, end - 16, hm);
          r(j - 1, 17, 2, 2, hl);
          r(j - 1, 17, 1, 1, hi);
        }
      } else if ([7, 12, 13, 18, 22, 24].includes(n)) {
        both((k) => {
          poly(hd, 0, 16, 9 * k, 16, 12 * k, 26, 6 * k, 23, 2 * k, 20);
          poly(hm, 0, 15, 9 * k, 16, 11 * k, 24, 6 * k, 21);
          line(k * 3, 17, k * 9, 21, hl);
          line(k * 4, 17, k * 6, 18, hi);
        });
      } else if (n === 9) {
        for (let j = -10; j <= 10; j += 5) tuft(j, 18 + Math.abs(j) / 5, 4, 4);
      } else {
        let k = [6, 11, 15, 21].includes(n) ? -1 : 1;
        let depth = n === 15 ? 27 : n === 8 ? 21 : n === 21 ? 22 : 24;
        poly(
          hd,
          -12 * k,
          22,
          -8 * k,
          14,
          7 * k,
          13,
          12 * k,
          21,
          11 * k,
          depth,
          6 * k,
          21,
          k,
          23,
          2 * k,
          20,
          -5 * k,
          22,
          -5 * k,
          19,
        );
        poly(
          hm,
          -11 * k,
          20,
          -7 * k,
          14,
          6 * k,
          13,
          10 * k,
          20,
          10 * k,
          depth - 2,
          5 * k,
          19,
          2 * k,
          21,
          3 * k,
          18,
          -4 * k,
          21,
          -4 * k,
          18,
        );
        line(-4 * k, 17, 4 * k, 15, hl);
        line(2 * k, 19, 7 * k, 16, hl);
        line(-3 * k, 17, 0, 16, hi);
        if (n === 16 || n === 14)
          for (let j = -8; j <= 8; j += 4) poly(hm, j - 2, 18, j, 22 + (j === 0 ? 3 : 0), j + 3, 18);
      }
    }
    c.translate(side ? (mirror ? 3 : -3) : 0, 0);
  }
  if (n === 6 && !o.hat) {
    tuft(-6, 13, 6, 6);
    bow(-7, 15);
  }
  if (n === 17 && !back && !side)
    both((k) => {
      r(k === 1 ? 9 : -13, 23, 5, 11, hd);
      r(k === 1 ? 10 : -12, 22, 3, 10, hm);
      r(k * 11, 24, 1, 5, hl);
    });
  if (n === 22 && !o.hat) for (let j = -12; j <= 12; j += 3) tuft(j, 14 + Math.round((j * j) / 18), 3, 3);
  if (n === 24 || n === 18) bow(side ? -10 : back ? 0 : 13, back ? 24 : 22);
  if (n === 11 || n === 7 || n === 15) gem(side ? -6 : -11, 23, 3, mid, sun);
  if (back && [2, 5, 7, 12, 14, 15, 17, 18, 22, 24].includes(n)) {
    let h = [2, 12, 17, 24].includes(n) ? 43 : 35;
    oval(0, h - 6, 12, 8, hd);
    r(-11, 24, 23, h - 24, hm);
    for (let j = -10; j <= 10; j += 4) {
      line(j, 27, j + 1, h - 2, hd);
      line(j + 1, 26, j + 2, h - 6, hl);
    }
    if (n === 24 || n === 18) bow(0, 25);
  }
  if (back && n === 6) {
    tuft(0, 28, 8, 11);
    tuft(1, 36, 6, 9);
    bow(0, 22);
  }
  if (!o.hat) {
    line(-8, 16, -4, 14, hl);
    line(-4, 14, 1, 14, hi);
    r(-6, 15, 2, 1, hi);
    r(4, 15, 3, 1, hl);
    if (n === 13) bow(0, 14);
  } else {
    // Broad dipped brim and folded blue crown
    poly(
      ink,
      -20,
      19,
      -19,
      15,
      -16,
      13,
      -10,
      11,
      -4,
      5,
      3,
      1,
      11,
      1,
      16,
      3,
      17,
      6,
      20,
      8,
      19,
      10,
      16,
      11,
      11,
      9,
      13,
      16,
      19,
      20,
      20,
      23,
      18,
      25,
      11,
      24,
      4,
      20,
      -2,
      17,
      -11,
      17,
      -17,
      24,
      -19,
      23,
    );
    poly(
      "463452",
      -19,
      18,
      -15,
      14,
      -6,
      13,
      6,
      17,
      18,
      22,
      18,
      24,
      11,
      23,
      3,
      19,
      -3,
      16,
      -11,
      16,
      -17,
      22,
      -18,
      22,
    );
    poly("464276", -10, 12, -4, 6, 4, 2, 11, 2, 15, 4, 16, 7, 19, 9, 15, 9, 9, 7, 12, 16);
    poly("6573ad", -7, 10, -1, 5, 5, 2, 11, 2, 15, 5, 16, 8, 11, 6, 6, 6, 8, 12);
    poly("929ddd", 0, 5, 6, 2, 10, 2, 13, 4, 8, 4, 6, 5, 11, 7, 8, 7, 4, 5);
    line(9, 2, 12, 3, "c7c7f3");
    line(6, 6, 8, 11, "353056");
    line(10, 7, 12, 13, "292343");
    poly("382648", -9, 11, -6, 8, 2, 8, 10, 12, 12, 16, 2, 13, -9, 13);
    line(-6, 9, 1, 9, "99614b");
    line(3, 10, 10, 13, "976044");
    if (!back) {
      let v = side ? 6 : 1;
      let j = side ? 10 : 8;
      rect(v - 3, j - 1, 7, 6, ink, gold, ink);
      r(v - 2, j, 5, 1, sun);
      r(v - 2, j, 1, 3, mid);
      r(v + 1, j + 2, 1, 1, mid);
    }
    poly("565589", -19, 17, -16, 14, -9, 11, 0, 12, 10, 16, 18, 21, 14, 21, 1, 16, -7, 14, -15, 15);
    line(-15, 14, -9, 12, "8fa1d8");
    line(-9, 12, -2, 13, "8392ca");
    line(-19, 17, -14, 14, mid);
    line(-14, 14, -7, 13, sun);
    line(-7, 13, 1, 15, sun);
    line(1, 15, 11, 19, mid);
    line(11, 19, 18, 22, mid);
    line(-12, 15, -5, 15, "b8744b");
    line(2, 17, 13, 22, "754451");
  }
  mirror = false;
  c.restore();
}
