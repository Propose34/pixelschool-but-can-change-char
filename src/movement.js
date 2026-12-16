"use strict";
// Position, seat routing, animation timing and scene composition.
const $ = (s) => document.getElementById(s),
  room = $("room"),
  ctx = room.getContext("2d");
let look = base();
let x = 153,
  y = 190,
  dir = 0,
  sitting = false,
  goal = null,
  phase = 0,
  walking = false,
  zoom = false,
  transition = 0,
  clock = 0;
let world = surface(360, 252),
  g = world.getContext("2d"),
  held = new Map();
function state() {
  $("sit").textContent = sitting ? "ลุกจากเก้าอี้ · E" : goal?.sit ? "กำลังไปนั่ง…" : "นั่งเก้าอี้ · E";
  $("note").textContent = sitting
    ? "นั่งอยู่ · กดลูกศรเพื่อเปลี่ยนมุม"
    : goal?.sit
      ? "เดินไปที่เก้าอี้"
      : "แตะพื้นเพื่อเดิน • ลองเปลี่ยนชุดได้ทุกท่า";
  $("zoom").textContent = zoom ? "ดูทั้งห้อง" : "ขยายตัว";
}
function walkTo(X, Y, sit = false) {
  let route = [],
    sx = x < 252 ? 225 : 279,
    ex = X < 252 ? 225 : 279;
  if (Y > 139 && Y < 162 && Math.abs(X - 252) < 25) Y = 163;
  let crosses = false;
  for (let j = 1; j < 100; j++) {
    let u = x + ((X - x) * j) / 100,
      v = y + ((Y - y) * j) / 100;
    if (Math.abs(u - 252) < 24 && v > 140 && v < 161) crosses = true;
  }
  if (crosses) {
    let top = y <= 140,
      bottom = y >= 161,
      endTop = Y <= 140,
      endBottom = Y >= 161;
    if ((top && endBottom) || (bottom && endTop)) {
      let z = Math.abs(x - 225) + Math.abs(X - 225) < Math.abs(x - 279) + Math.abs(X - 279) ? 225 : 279;
      route.push([z, top ? 137 : 164], [z, endTop ? 137 : 164]);
    } else if (!top && !bottom && !endTop && !endBottom) {
      route.push([sx, 164], [ex, 164]);
    } else if (top || bottom) route.push([ex, top ? 137 : 164]);
    else route.push([sx, endTop ? 137 : 164]);
  }
  goal = { x: X, y: Y, sit };
  for (let [u, v] of route.reverse()) goal = { x: u, y: v, next: goal, sit };
}
function chairAction() {
  held.clear();
  if (sitting) {
    sitting = false;
    goal = null;
    transition = 0;
    dir = 0;
  } else if (goal?.sit) goal = null;
  else walkTo(seat.x, seat.y + 9, true);
  state();
}
const vec = [
  [0, 1],
  [-1, 0],
  [1, 0],
  [0, -1],
];
function face(id, k) {
  dir = k;
  goal = null;
  state();
  if (!sitting) {
    held.delete(id);
    held.set(id, k);
  }
}
function tick(dt) {
  clock += dt;
  let dx = 0,
    dy = 0,
    dist = dt * 74;
  if (sitting) {
    transition = Math.min(1, transition + dt * 5);
    walking = false;
    return;
  }
  if (held.size) {
    dir = [...held.values()].pop();
    [dx, dy] = vec[dir];
  } else if (goal) {
    let u = goal.x - x,
      v = goal.y - y,
      h = Math.hypot(u, v);
    if (h <= dist) {
      x = goal.x;
      y = goal.y;
      if (goal.next) {
        goal = goal.next;
        return;
      }
      sitting = !!goal.sit;
      if (sitting) {
        dir = 0;
        transition = 0;
      }
      goal = null;
      state();
    } else {
      dx = u / h;
      dy = v / h;
      dir = Math.abs(u) > Math.abs(v) ? (u > 0 ? 2 : 1) : v > 0 ? 0 : 3;
    }
  }
  let X = Math.max(22, Math.min(338, x + dx * dist)),
    Z = Math.max(95, Math.min(242, y + dy * dist));
  if (!goal && Math.abs(X - seat.x) < 24 && Z > seat.y - 16 && Z < seat.y + 5) {
    if (Math.abs(x - seat.x) >= 24) X = x;
    else Z = y;
  }
  let d = Math.hypot(X - x, Z - y);
  walking = d > 0.01;
  if (walking) phase = (phase + d / 3) % 8;
  else phase = 0;
  x = X;
  y = Z;
}
function render() {
  c = g;
  g.drawImage(bg, 0, 0);
  if (goal && !goal.sit) {
    oval(Math.round(goal.x), Math.round(goal.y), 6, 3, Y);
    oval(Math.round(goal.x), Math.round(goal.y), 4, 2, "b46b75");
  }
  let py = sitting ? y - 11 * transition : y;
  function player() {
    c = g;
    if (!sitting) oval(Math.round(x), Math.round(y), 13, 3, "5c314b80");
    witch(
      g,
      x,
      py,
      look,
      dir,
      walking ? phase : -1,
      sitting && transition > 0.45,
      Math.sin(clock * 2.5) > 0.15 ? -1 : 0,
    );
  }
  if (y < seat.y - 12 && !sitting) {
    player();
    chair();
    chair(true);
  } else {
    chair();
    player();
    if (sitting && dir === 3) backrest();
    chair(true);
  }
  c = g;
  for (let j = 0; j < 9; j++) {
    let z = (clock * 0.35 + j * 0.37) % 1;
    if (z > 0.65) continue;
    let xx = 25 + ((j * 157) % 307),
      yy = Math.floor(35 + ((j * 83) % 192) - z * 16);
    sparkle(xx, yy, z > 0.2 && z < 0.4 ? 2 : 0, "fff1b9");
  }
  ctx.imageSmoothingEnabled = false;
  if (zoom) {
    let sx = Math.round(x - 90),
      sy = Math.round(py - 76);
    ctx.fillStyle = "#382645";
    ctx.fillRect(0, 0, 360, 252);
    ctx.drawImage(world, -sx * 2, -sy * 2, 720, 504);
  } else ctx.drawImage(world, 0, 0);
}
