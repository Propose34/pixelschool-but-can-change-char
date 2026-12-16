"use strict";
// Character palettes and layered renderer. Requires pixels.js only.
const skins = [
  "ffe3ca f5ba9f d98781",
  "ffd09d e79b72 c76a5b",
  "e7a373 bf7053 984654",
  "bc7454 93483e 693342",
  "804436 602e32 482134",
].map((s) => s.split(" "));
const hairs = [
  "695064 a38489 dab6a9 ffe2bb",
  "702c39 b34444 ec8053 ffbc76",
  "332346 523563 87528c c180af",
  "855137 d79151 ffc86a ffe89f",
  "3c325e 6960a0 a49bd4 e2d6ff",
].map((s) => s.split(" "));
const suits = [
  "362344 4e345e 74517c e8a451",
  "133344 205766 358e88 f7c264",
  "55213d 8f3050 c44960 f8c795",
  "263359 385487 6088bb bde5ec",
  "57384a 875743 b87948 93e3b5",
].map((s) => s.split(" "));
const base = () => ({ skin: 1, hair: 0, suit: 0, hat: true, glasses: true });

// Origin: horizontal center, feet. Direction: 0 front, 1 left, 2 right, 3 back.
// Use phase -1 for idle or 0..7 for walking. Sitting overrides walking.
function witch(g, x, y, o, dir = 0, phase = -1, sitting = false, bob = 0) {
  c = g;
  c.save();
  c.translate(Math.round(x), Math.round(y) - 63);
  let side = dir === 1 || dir === 2,
    back = dir === 3,
    walk = phase >= 0 && !sitting,
    f = walk ? Math.floor(phase) % 8 : 0;
  mirror = dir === 1;
  let [skin, shade, blush] = skins[o.skin],
    [hd, hm, hl, hi] = hairs[o.hair],
    [a, b, l, t] = suits[o.suit],
    n = o.hair,
    q = o.suit;
  let swing = [0, 2, 3, 2, 0, -2, -3, -2][f],
    lift = [0, 1, 1, 0, 0, 0, 0, 0],
    up = walk ? [0, -1, 0, 1, 0, -1, 0, 1][f] : sitting ? 1 : bob;
  function boot(cx, cy, k) {
    let trouser = ["443046", "25334c", "632a43", "253254", "5c433a"][q];
    r(cx - 3, cy - 9, 7, 10, I);
    r(cx - 2, cy - 9, 5, 6, trouser);
    r(cx - 2, cy - 8, 2, 3, l);
    let dx = side ? 2 : back ? 0 : k;
    r(cx - 3 + dx, cy - 3, 7, 4, I);
    r(cx - 2 + dx, cy - 3, 5, 3, q === 3 ? "59435c" : "603948");
    r(cx - 2 + dx, cy - 3, 3, 1, "a26657");
    r(cx - 2, cy - 5, 5, 1, q === 4 ? Y : "99604a");
  }
  for (let k of [-1, 1]) {
    let step = k * swing,
      idx = (f + (k < 0 ? 4 : 0)) % 8,
      xx = side ? (walk ? [0, 3, 6, 3, 0, -3, -6, -3][idx] : k) : k * 4,
      yy = sitting ? 58 : 62 - (walk ? [3, 2, 0, 0, 0, 0, 0, 2][idx] : 0);
    if (walk && side) {
      poly(I, -3, 48, 3, 48, xx + 3, yy - 3, xx - 3, yy - 3);
      line(0, 49, xx, yy - 4, b);
    }
    if (sitting && side) {
      rect(0, 47, 11, 6, I, a, l);
    }
    if (sitting) {
      xx = side ? 9 : k * 5;
      r(xx - 4, 48, 9, 6, I);
      r(xx - 3, 49, 7, 4, l);
    }
    boot(xx, yy, k);
  }
  c.translate(0, up);
  function locks() {
    if (n === 1) {
      for (let k of [-1, 1]) {
        oval(k * 12, 26, 6, 6, I);
        oval(k * 12, 26, 5, 5, hm);
        oval(k * 12 - 1, 24, 3, 2, hl);
        r(k * 12 - 2, 28, 5, 2, hd);
      }
    }
    if (n === 2 || n === 3) {
      for (let k of [-1, 1]) {
        let z = side ? -10 : k * 11;
        poly(I, z - 4, 30, z + 4, 30, z + 5, 45, z + 3, 49, z - 4, 47, z - 5, 40);
        poly(hd, z - 3, 32, z + 3, 31, z + 4, 44, z + 2, 47, z - 3, 46, z - 4, 39);
        line(z - 2, 34, z - 2, 44, hm);
        if (n === 3) {
          for (let j = 0; j < 4; j++) {
            oval(z, 36 + j * 3, 3, 2, hm);
            line(z - 2, 35 + j * 3, z, 37 + j * 3, hl);
          }
          r(z - 2, 46, 5, 2, b);
        }
      }
    }
    if (n === 0) {
      oval(side ? -9 : 0, 36, side ? 5 : 12, 6, I);
      oval(side ? -9 : 0, 36, side ? 4 : 11, 5, hm);
    }
  }
  locks();
  function arm(k) {
    let z = side ? -1 : k * 9,
      hand = side ? (sitting ? 7 : -swing) : sitting ? k * 7 : k * 11,
      dy = sitting ? -2 : side ? 0 : Math.round(k * swing * 0.6);
    oval(hand, 50 + dy, 3, 3, I);
    oval(hand, 50 + dy, 2, 2, shade);
    r(hand - 1, 49 + dy, 2, 2, skin);
    poly(I, z - 3, 39, z + 2, 39, hand + 4, 47 + dy, hand + 2, 50 + dy, hand - 4, 48 + dy);
    poly(b, z - 2, 40, z + 1, 40, hand + 3, 46 + dy, hand + 2, 49 + dy, hand - 3, 47 + dy);
    line(z - 1, 41, hand - 2, 45 + dy, l);
    line(hand - 3, 46 + dy, hand + 2, 48 + dy, t);
    r(hand - 1, 47 + dy, 2, 1, Y);
  }
  if (!side && !sitting) {
    arm(-1);
    arm(1);
  }
  let m = sitting ? 52 : q === 1 || q === 4 ? 51 : q === 3 ? 54 : 57,
    wide = sitting ? 11 : q === 2 ? 13 : q === 4 ? 8 : 10;
  poly(I, -8, 38, 7, 38, 8, 46, wide, m - 1, 5, m + 1, -5, m + 1, -wide, m - 1, -7, 46);
  poly(a, -7, 39, 6, 39, 7, 46, wide - 1, m - 2, 5, m, -5, m, -wide + 1, m - 2, -6, 46);
  for (let k of [-1, 1]) {
    poly(b, k, 41, k * 6, 40, k * 6, 46, k * (wide - 2), m - 2, k * 4, m - 1);
    line(k * 6, 45, k * (wide - 2), m - 3, l);
    line(k * 3, m - 1, k * (wide - 1), m - 2, t);
    if (!back && !side) {
      line(k * 7, 41, 0, 46, t);
      line(k, 46, k * 3, m - 1, t);
      r(k * 5, m - 4, 1, 2, t);
    }
  }
  if (!side && !back) {
    poly(W, -4, 39, 4, 39, 0, 45);
    line(-5, 40, -1, 45, l);
    line(5, 40, 1, 45, l);
  }
  if (q === 1 || q === 4) {
    r(-7, 46, 15, 3, "492633");
    r(-1, 46, 4, 3, Y);
    r(0, 47, 2, 1, I);
    r(-6, 49, 4, 2, "bb7644");
  }
  if (q === 2) {
    r(-7, 47, 15, 2, "ffe1af");
    for (let j = -8; j <= 8; j += 4) r(j, m - 3, 2, 1, W);
  }
  if (q === 3) {
    r(-6, 41, 13, 3, "b6eefa");
    r(-6, 44, 3, 7, "92c9ea");
    r(-6, 48, 3, 1, W);
  }
  if (back) {
    poly(t, -7, 39, 7, 39, 0, 46);
    poly(l, -6, 39, 6, 39, 0, 44);
    gem(0, 49, 2, t, W);
  }
  if (side) arm(1);
  else if (sitting) {
    arm(-1);
    arm(1);
  }
  c.translate(0, walk || sitting ? 0 : bob);
  oval(0, 30, 14, 11, I);
  oval(0, 29, 13, 11, hd);
  oval(0, 27, 12, 9, hm);
  oval(-2, 25, 9, 5, hl);
  if (!back) {
    let xx = side ? 4 : 0;
    oval(xx, 32, side ? 9 : 11, 8, I);
    oval(xx, 32, side ? 8 : 10, 7, shade);
    oval(xx, 33, side ? 8 : 9, 6, skin);
    if (side) {
      r(12, 33, 3, 2, I);
      r(12, 33, 2, 1, skin);
    }
    for (let v of side ? [7] : [-5, 5]) {
      oval(v, 35, 2, 1, blush);
      r(v - 1, 30, 3, 5, I);
      r(v - 2, 30, 4, 1, D);
      r(v, 33, 1, 2, "8c4e48");
      r(v - 1, 31, 1, 1, W);
      if (o.glasses) {
        for (let k of [-1, 1]) {
          r(v - 2, 32 + k * 4, 5, 1, D);
          r(v + k * 4, 30, 1, 5, D);
          r(v + k * 3, 29, 1, 1, D);
          r(v + k * 3, 35, 1, 1, D);
        }
        r(v - 3, 31, 1, 2, W);
        r(v - 2, 30, 1, 1, W);
      }
    }
    if (o.glasses) r(side ? -2 : -1, 31, side ? 6 : 3, 1, I);
    r(side ? 10 : -1, 37, side ? 2 : 3, 1, "954c54");
    if (side) {
      oval(-2, 34, 3, 3, hd);
      oval(-2, 34, 2, 2, skin);
      r(-2, 36, 1, 2, Y);
    }
  }
  if (back) {
    oval(0, 31, 13, 9, hd);
    oval(-1, 28, 11, 9, hm);
    for (let i = -9; i < 10; i += 4) line(i, 27, i + 1, 34, hl);
    if (n === 0 || n === 4) {
      oval(0, 37, 6, 5, I);
      oval(0, 37, 5, 4, hm);
      oval(-1, 36, 3, 2, hl);
    }
  } else {
    if (side) {
      poly(hd, -13, 29, -9, 22, 4, 20, 10, 25, 1, 33, -4, 32, -5, 38, -12, 36);
      poly(hm, -12, 28, -7, 21, 6, 22, 0, 30, -6, 32, -9, 35);
      line(-10, 27, -3, 24, hl);
      line(-10, 29, -5, 27, hl);
    } else {
      for (let k of [-1, 1]) {
        let end = n === 4 ? 33 : n === 2 ? 43 : 39;
        poly(I, k * 6, 22, k * 14, 26, k * 13, 36, k * 9, end, k * 8, 35, k * 9, 30, k * 4, 26);
        poly(hm, k * 6, 23, k * 13, 26, k * 12, 35, k * 10, end - 2, k * 9, 35, k * 10, 29, k * 5, 26);
        line(k * 7, 25, k * 11, 30, hl);
        line(k * 11, 31, k * 10, 34, hl);
      }
    }
    let sh = side ? 3 : 0;
    c.translate(side && mirror ? -sh : sh, 0);
    if (n === 0 || n === 2) {
      poly(hd, -11, 26, -4, 20, 7, 21, 10, 29, 4, 27, 1, 25, -6, 29, -10, 33);
      poly(hm, -11, 26, -4, 20, 6, 21, 9, 28, 4, 26, 1, 24, -5, 28, -10, 31);
      line(-9, 28, -3, 23, hl);
      line(-7, 28, -2, 24, hi);
      line(3, 23, 6, 26, hl);
    }
    if (n === 1 || n === 3) {
      for (let i = -8; i <= 8; i += 4) {
        let z = 27 + Math.abs(i) / 4;
        r(i - 2, 23, 5, z - 22, hd);
        r(i - 2, 23, 4, z - 23, hm);
        r(i - 1, 24, 2, 2, hl);
      }
    }
    if (n === 4) {
      for (let j = -9; j < 10; j += 5) {
        oval(j, 24, 4, 4, hd);
        oval(j, 23, 4, 4, hm);
        r(j - 2, 21, 3, 2, hl);
      }
    }
    c.translate(side && mirror ? sh : -sh, 0);
  }
  if (!o.hat) {
    if (n === 4) {
      oval(-4, 18, 6, 5, I);
      oval(-4, 18, 5, 4, hm);
      line(-7, 17, -3, 15, hl);
    } else {
      line(-8, 21, -3, 19, hl);
      r(-5, 20, 3, 1, hi);
    }
  } else {
    poly(
      I,
      -20,
      22,
      -18,
      18,
      -11,
      15,
      -4,
      6,
      3,
      2,
      10,
      1,
      14,
      3,
      19,
      11,
      17,
      13,
      11,
      11,
      14,
      18,
      21,
      24,
      21,
      28,
      18,
      30,
      9,
      27,
      -1,
      23,
      -9,
      23,
      -15,
      28,
      -19,
      26,
    );
    poly(
      P,
      -18,
      22,
      -16,
      18,
      -10,
      16,
      -3,
      7,
      4,
      3,
      10,
      2,
      14,
      5,
      17,
      11,
      10,
      9,
      12,
      18,
      19,
      24,
      20,
      27,
      17,
      28,
      9,
      25,
      -1,
      21,
      -10,
      21,
      -16,
      26,
      -18,
      25,
    );
    poly(D, -9, 16, 0, 7, 7, 5, 13, 9, 9, 8, 11, 17, 5, 15, 0, 16);
    poly("66416b", -9, 15, -1, 6, 6, 3, 11, 3, 15, 8, 10, 6, 5, 6, 0, 13);
    line(-4, 10, 2, 5, "93607d");
    line(4, 4, 9, 4, L);
    poly("8e4e48", -11, 14, -4, 13, 4, 14, 12, 17, 13, 20, 3, 17, -11, 17);
    line(-10, 15, -2, 14, G);
    line(2, 15, 11, 18, G);
    if (!back) {
      let xx = side ? 8 : 1;
      r(xx - 3, side ? 15 : 13, 7, 5, I);
      r(xx - 2, side ? 15 : 13, 5, 5, G);
      r(xx - 1, side ? 16 : 14, 3, 3, D);
      r(xx - 2, side ? 15 : 13, 3, 1, Y);
    }
    poly(D, -18, 23, -14, 20, -6, 19, 4, 20, 13, 23, 19, 27, 16, 28, 3, 23, -8, 22, -16, 26);
    line(-18, 21, -12, 18, Y);
    line(-12, 18, -3, 18, G);
    line(-3, 18, 6, 20, Y);
    line(6, 20, 14, 23, G);
    line(14, 23, 19, 26, Y);
    r(-12, 17, 5, 1, W);
  }
  mirror = false;
  c.restore();
}
