"use strict";
// Wardrobe, input bindings, PNG and sprite sheet export, main loop.
const names = {
  skin: ["งาช้าง", "พีช", "น้ำผึ้ง", "คาราเมล", "โกโก้"],
  hair: ["ผมมวยต่ำ", "มวยคู่", "ยาวแสกข้าง", "เปียคู่", "สั้นหยักศก"],
  suit: ["แม่มดม่วง", "นักสำรวจ", "กุหลาบแดง", "นักเวทน้ำแข็ง", "นักพฤกษศาสตร์"],
};
let opts = {};
for (let key of Object.keys(names)) {
  opts[key] = names[key].map((name, index) => {
    let b = document.createElement("button");
    b.title = name;
    b.setAttribute("aria-label", name);
    let v = key === "skin" ? document.createElement("i") : surface(40, 38);
    if (key === "skin") v.style.background = "#" + skins[index][0];
    b.append(v);
    $(key).append(b);
    b.onclick = () => {
      look[key] = index;
      update();
    };
    return { b, v };
  });
}
function update() {
  for (let key in opts) {
    $(key + "Name").textContent = names[key][look[key]];
    opts[key].forEach(({ b, v }, i) => {
      b.setAttribute("aria-pressed", i === look[key]);
      if (key === "skin") return;
      let t = v.getContext("2d");
      t.clearRect(0, 0, 40, 38);
      let o = { ...look, [key]: i, hat: false };
      if (key === "hair") witch(t, 19, 54, o);
      else {
        t.save();
        t.beginPath();
        t.rect(0, 7, 40, 31);
        t.clip();
        witch(t, 19, 35, { ...o, hair: 0 });
        t.restore();
      }
    });
  }
  for (let k of ["hat", "glasses"]) $(k).setAttribute("aria-pressed", look[k]);
  state();
  render();
}
for (let k of ["hat", "glasses"])
  $(k).onclick = () => {
    look[k] = !look[k];
    update();
  };
$("random").onclick = () => {
  for (let k in names) look[k] = Math.floor(Math.random() * 5);
  update();
};
$("reset").onclick = () => {
  look = base();
  held.clear();
  goal = null;
  x = 153;
  y = 190;
  sitting = walking = false;
  dir = 0;
  zoom = false;
  update();
};
$("sit").onclick = chairAction;
$("zoom").onclick = () => {
  zoom = !zoom;
  state();
  render();
};
let keymap = { ArrowDown: 0, KeyS: 0, ArrowLeft: 1, KeyA: 1, ArrowRight: 2, KeyD: 2, ArrowUp: 3, KeyW: 3 };
window.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.code in keymap) {
    e.preventDefault();
    if (!e.repeat) face(e.code, keymap[e.code]);
  }
  if (!e.repeat && (e.code === "KeyE" || (e.code === "Escape" && (sitting || goal?.sit)))) chairAction();
});
window.addEventListener("keyup", (e) => held.delete(e.code));
window.addEventListener("blur", () => held.clear());
document.querySelectorAll("[data-dir]").forEach((b) => {
  b.onpointerdown = (e) => {
    e.preventDefault();
    b.setPointerCapture(e.pointerId);
    face(e.pointerId, +b.dataset.dir);
  };
  b.onpointerup = b.onpointercancel = b.onlostpointercapture = (e) => held.delete(e.pointerId);
  b.onclick = (e) => {
    if (e.detail === 0) {
      dir = +b.dataset.dir;
      render();
    }
  };
});
room.onpointerdown = (e) => {
  let bounds = room.getBoundingClientRect(),
    X = ((e.clientX - bounds.left) * 360) / bounds.width,
    Z = ((e.clientY - bounds.top) * 252) / bounds.height;
  if (zoom) {
    X = X / 2 + Math.round(x - 90);
    Z = Z / 2 + Math.round(y - (sitting ? 11 : 0) - 76);
  }
  if (Math.abs(X - seat.x) < 24 && Z >= seat.y - 56 && Z <= seat.y + 6) {
    chairAction();
    return;
  }
  held.clear();
  sitting = false;
  walkTo(Math.max(22, Math.min(X, 338)), Math.max(95, Math.min(Z, 242)));
  state();
};
$("save").onclick = () => {
  let out = surface(50, 68),
    a = document.createElement("a");
  witch(out.getContext("2d"), 25, 65, look, dir, walking ? phase : -1, sitting);
  a.download =
    "Witch-" + [look.skin, look.hair, look.suit, dir, sitting ? "sit" : "stand"].join("-") + ".png";
  a.href = out.toDataURL();
  a.click();
};
function atlas() {
  const out = surface(480, 256),
    b = out.getContext("2d");
  for (let d = 0; d < 4; d++)
    for (let j = 0; j < 10; j++)
      witch(b, j * 48 + 24, d * 64 + 63, look, d, j === 0 || j === 9 ? -1 : j - 1, j === 9);
  return out;
}
$("sheet").onclick = () => {
  let a = document.createElement("a");
  a.download = "Witch-48x64-front-left-right-back.png";
  a.href = atlas().toDataURL();
  a.click();
  $("note").textContent = "48×64 px ต่อช่อง · หน้า ซ้าย ขวา หลัง · ยืน / เดิน 8 เฟรม / นั่ง";
};
let last = 0;
function frame(now) {
  tick(Math.min(0.05, (now - last) / 1000));
  last = now;
  render();
  requestAnimationFrame(frame);
}
update();
requestAnimationFrame(frame);
