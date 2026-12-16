"use strict";
// Static room background, chair and foreground backrest.
const bg = surface(360, 252);
function sparkle(x, y, n, color) {
  r(x - n, y, n * 2 + 1, 1, color);
  r(x, y - n, 1, n * 2 + 1, color);
  r(x - 1, y - 1, 3, 3, color);
}
function chamber() {
  c = bg.getContext("2d");
  for (let i = 0; i < 360; i += 30)
    for (let j = 0; j < 252; j += 21) {
      let k = ((i / 30) * 7 + (j / 21) * 3) % 5;
      r(i, j, 30, 21, "b37586");
      r(i + 1, j + 1, 29, 20, j < 84 ? "efb5aa" : ["efb1af", "f1b3b0", "f6bab1", "f4b6b3", "eeb0ad"][k]);
      r(i + 2, j + 1, 27, 1, "ffcebb");
      r(i + 1, j + 2, 1, 17, "fcc6b4");
      r(i + 1, j + 19, 29, 2, "db97a0");
      r(i + 2, j + 18, 3, 1, "ffdac0");
    }
  for (let x of [0, 349, 89, 260]) {
    rect(x, -3, 12, 89, "864557", "c67765", "f1a66c");
    r(x + 3, 0, 2, 82, "ffe19a");
    r(x + 8, 0, 2, 82, "db835d");
    rect(x - 2, 66, 16, 16, "854455", "e08c5a", "ffce87");
  }
  for (let x of [48, 312]) {
    rect(x - 34, 3, 69, 72, D, "a35855", G, "8a474c", "64334a");
    for (let j = 0; j < 3; j++) {
      let y = 21 + j * 21;
      for (let i = 0; i < 11; i++) {
        let h = 9 + ((j * 5 + i * 7) % 7),
          X = x - 30 + i * 5;
        let k = ["a04a64", "467674", "905682", "c37a53", "515580"][(i + j * 3) % 5];
        r(X, y - h, 5, h, I);
        r(X + 1, y - h + 1, 4, h - 1, k);
        r(X + 1, y - h + 3, 3, 1, Y);
        r(X + 1, y - 3, 3, 1, G);
      }
      rect(x - 32, y, 65, 6, "66334a", "bc6456", "eda462");
      r(x - 31, y + 1, 63, 1, Y);
    }
    rect(x - 36, 69, 73, 9, D, "ae5751", "e3925e");
    r(x - 32, 70, 64, 1, Y);
  }
  rect(104, -7, 152, 80, P, "f19767", Y, D, "995667");
  for (let x of [132, 180, 228]) {
    oval(x, 20, 22, 28, D);
    r(x - 22, 18, 45, 46, D);
    for (let i = 0; i < 61; i++) {
      let w = i < 20 ? Math.floor(20 * Math.sqrt(1 - (i - 20) ** 2 / 550)) : 20;
      r(
        x - w,
        i,
        w * 2 + 1,
        1,
        ["665590", "876aac", "ab83bd", "dea2ca", "f9bed2", "ffd2bf", "ffe4c7"][Math.floor(i / 10)],
      );
    }
    for (let i = 0; i < 11; i++) r(x - 17 + ((i * 11) % 34), (i * 13 + 5) % 41, 1, 1, W);
    sparkle(x - 8, 16, 3, W);
    for (let j = -18; j <= 18; j += 6) {
      let yy = 47 + ((j + 18) % 9);
      oval(x + j, yy, 3, 5, "a6699c");
      r(x + j - 3, yy, 7, 62 - yy, "a6699c");
      r(x + j, yy - 1, 1, 2, Y);
    }
    r(x - 1, 0, 3, 62, P);
    r(x, 0, 1, 62, G);
    r(x - 20, 31, 41, 3, P);
    r(x - 20, 32, 41, 1, Y);
  }
  oval(194, 15, 8, 8, W);
  oval(197, 12, 7, 7, "876aac");
  for (let x of [103, 256]) {
    let k = x === 103 ? 1 : -1;
    poly(
      "673252",
      x - 3 * k,
      0,
      x + 29 * k,
      0,
      x + 18 * k,
      29,
      x + 8 * k,
      44,
      x + 18 * k,
      67,
      x - 3 * k,
      67,
    );
    for (let i of [1, 7, 13, 19]) {
      line(x + i * k, 0, x + Math.round(i * 0.32) * k, 42, "b95671");
      line(x + i * k + 1, 0, x + Math.round(i * 0.32) * k + 1, 42, "943d68");
    }
    line(x + 27 * k, 0, x + 8 * k, 42, Y);
    line(x + 8 * k, 44, x + 17 * k, 65, G);
    r(x - 5, 41, 12, 4, G);
    gem(x, 43, 3, "be5d53", Y);
  }
  rect(0, 72, 360, 12, "823f54", "cb7363", "ef9b70");
  r(0, 74, 360, 2, "ffdb99");
  r(0, 84, 360, 4, "c17d88");
  for (let x of [93, 266]) {
    line(x, 0, x, 21, D);
    oval(x, 31, 10, 13, "aa5352");
    oval(x, 31, 9, 12, G);
    oval(x, 31, 7, 10, "ffe398");
    oval(x, 31, 5, 8, "fff9c4");
    rect(x - 7, 19, 15, 5, D, G, Y);
    rect(x - 6, 40, 13, 6, D, G, Y);
    gem(x, 48, 3, G, W);
  }
  for (let j of [0, 1]) {
    let y = 89 + j * 7;
    r(0, y, 360, 7, "d08789");
    r(0, y, 360, 3, "ffceaf");
    r(0, y + 6, 360, 1, "a45c79");
  }
  for (let x of [22, 337]) {
    oval(x, 109, 19, 5, "b77781");
    rect(x - 12, 91, 25, 17, D, "ad5461", "e98c6b");
    rect(x - 15, 89, 31, 6, D, G, Y);
    gem(x, 101, 4, "af5363", Y);
    for (let j = 0; j < 14; j++) {
      let X = x - 16 + ((j * 11) % 32),
        y = 72 + ((j * 7) % 17);
      oval(X, y, 7, 7, "345054");
      oval(X, y - 1, 6, 6, "4e8358");
      oval(X - 1, y - 3, 4, 3, "93bc61");
    }
    for (let j = 0; j < 6; j++) {
      let X = x - 14 + ((j * 13) % 29),
        y = 69 + ((j * 7) % 17);
      oval(X, y, 5, 4, "9c4862");
      oval(X, y - 1, 4, 4, "ff8ea1");
      r(X - 2, y - 3, 4, 2, W);
      r(X - 1, y, 2, 2, Y);
    }
  }
  // Woven rug with a compass rose
  for (let [w, h, col] of [
    [113, 57, "aa5e78"],
    [112, 55, "6a355f"],
    [109, 53, Y],
    [107, 51, "a75076"],
    [103, 48, "ffbf78"],
    [102, 47, "89476c"],
    [98, 44, "a55677"],
  ])
    oval(175, 180, w, h, col);
  for (let j = 0; j < 32; j++) {
    let u = (j * Math.PI) / 16;
    let x = Math.round(175 + 98 * Math.cos(u)),
      y = Math.round(180 + 44 * Math.sin(u));
    gem(x, y, j % 4 ? 2 : 4, G, Y);
  }
  for (let i = 0; i < 8; i++) {
    let u = (i * Math.PI) / 4,
      a = [175, 180];
    for (let [v, d] of [
      [-0.39, 0.28],
      [0, 1],
      [0.39, 0.28],
    ])
      a.push(Math.round(175 + 62 * d * Math.cos(u + v)), Math.round(180 + 32 * d * Math.sin(u + v)));
    poly("d77e79", ...a);
    line(a[2], a[3], a[4], a[5], "efaa81");
  }
  for (let x of [35, 325])
    for (let y of [142, 206]) {
      poly("c4818a", x - 9, y, x, y - 7, x + 9, y, x, y + 7);
      gem(x, y, 5, "ffd29f", W);
    }
}
chamber();
const seat = { x: 252, y: 156 };
function chair(front = false) {
  c.save();
  c.translate(seat.x, seat.y);
  if (!front) {
    oval(0, 0, 23, 6, "81485c");
    for (let k of [-1, 1]) {
      rect(k * 15 - 2, -43, 6, 45, I, "ad5c42", G);
      gem(k * 15, -45, 4, D, G);
      gem(k * 15, -45, 2, G, Y);
    }
    poly(I, -16, -41, -11, -47, 0, -52, 11, -47, 16, -41, 16, -12, -16, -12);
    poly(G, -15, -40, -10, -46, 0, -50, 10, -46, 15, -40, 15, -13, -15, -13);
    poly(P, -13, -39, -9, -44, 0, -47, 9, -44, 13, -39, 13, -15, -13, -15);
    oval(0, -32, 11, 12, "934773");
    r(-11, -34, 23, 18, "934773");
    line(-10, -37, -1, -43, "d58192");
    gem(0, -35, 4, "c5767b", Y);
    rect(-18, -19, 37, 10, D, "a75f51", G);
    rect(-16, -21, 33, 8, I, "d27588", "aa5380");
    r(-15, -20, 31, 1, "fba69d");
    r(-15, -13, 31, 1, Y);
  } else {
    for (let k of [-1, 1]) {
      rect(k * 16 - 2, -22, 5, 24, D, "bf6d48", G);
      rect(k * 16 - 3, -24, 7, 6, I, G, Y);
    }
  }
  c.restore();
}
function backrest() {
  c.save();
  c.translate(seat.x, seat.y);
  rect(-16, -32, 33, 21, D, G, "a75843", "783d69");
  r(-12, -28, 25, 13, "994b77");
  r(-14, -31, 29, 1, Y);
  gem(0, -23, 5, "cb785f", Y);
  gem(0, -23, 2, Y, W);
  c.restore();
}
