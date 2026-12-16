"use strict";
// Shared pixel drawing primitives. Colors are hex values without #.
function surface(w, h) {
  let a = document.createElement("canvas");
  a.width = w;
  a.height = h;
  return a;
}
let c,
  mirror = false;
function r(x, y, w, h, col) {
  c.fillStyle = "#" + col;
  c.fillRect(Math.round(mirror ? 1 - x - w : x), Math.round(y), w, h);
}
function line(x, y, X, Y, col) {
  let n = Math.max(Math.abs(X - x), Math.abs(Y - y), 1);
  for (let i = 0; i <= n; i++) r(x + ((X - x) * i) / n, y + ((Y - y) * i) / n, 1, 1, col);
}
function poly(col, ...a) {
  let yy = a.filter((_, i) => i % 2);
  for (let y = Math.min(...yy); y <= Math.max(...yy); y++) {
    let hits = [];
    for (let i = 0; i < a.length; i += 2) {
      let j = (i + 2) % a.length,
        x = a[i],
        v = a[i + 1],
        X = a[j],
        V = a[j + 1];
      if ((v <= y && V > y) || (V <= y && v > y)) hits.push(x + ((X - x) * (y - v)) / (V - v));
    }
    hits.sort((a, b) => a - b);
    for (let j = 0; j < hits.length; j += 2) {
      let l = Math.round(hits[j]);
      r(l, y, Math.round(hits[j + 1]) - l + 1, 1, col);
    }
  }
  for (let j = 0; j < a.length; j += 2)
    line(a[j], a[j + 1], a[(j + 2) % a.length], a[(j + 3) % a.length], col);
}
function oval(x, y, w, h, col) {
  for (let i = -h; i <= h; i++) {
    let z = Math.floor(w * Math.sqrt(1 - (i * i) / (h + 0.25) ** 2));
    r(x - z, y + i, z * 2 + 1, 1, col);
  }
}
function gem(x, y, n, a, b) {
  poly(a, x, y - n, x + n, y, x, y + n, x - n, y);
  line(x - n + 1, y, x, y - n + 1, b);
  r(x - 1, y - 1, 2, 2, "fff6cb");
}
const I = "291b37",
  W = "fff6db",
  G = "efac56",
  Y = "ffda80",
  P = "4f345b",
  D = "362343",
  L = "795074";
function rect(x, y, w, h, ...colors) {
  for (let k of colors) {
    r(x++, y++, w, h, k);
    w -= 2;
    h -= 2;
  }
}
