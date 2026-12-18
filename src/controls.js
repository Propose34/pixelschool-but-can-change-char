"use strict";
// Wardrobe, input bindings, PNG and sprite sheet export, main loop.
const names = {
  skin: ["งาช้าง", "พีช", "น้ำผึ้ง", "คาราเมล", "โกโก้"],
  hair: hairList,
  tint: [
    "เกาลัด",
    "แดงเชอร์รี",
    "ม่วงเข้ม",
    "น้ำผึ้ง",
    "ลาเวนเดอร์",
    "ดำ",
    "เงิน",
    "หยก",
    "ชมพู",
    "น้ำเงิน",
  ],
  suit: [
    "นักเวทน้ำเงิน",
    "นักสำรวจ",
    "กุหลาบแดง",
    "นักเวทน้ำแข็ง",
    "นักพฤกษศาสตร์",
    "แจ็กเก็ตส้ม",
    "กะลาสี",
    "เสื้อโบชมพู",
    "ฮู้ดป่า",
    "ไหมพรมลายน้ำผึ้ง",
    "เสื้อคลุมราตรี",
    "เชิ้ตเนกไท",
  ],
  pants: [
    "สแลคเข้ม",
    "ยีนส์พับขา",
    "ชิโนขากว้าง",
    "ขาสั้นสีเชอร์รี",
    "คาร์โก้",
    "ขาพองขอบทอง",
    "ขาสั้นกับถุงเท้า",
    "ขายาวสีครีม",
    "แถบข้าง",
    "ขายาวปักดาว",
  ],
};
let opts = {};
const panels = { hair: "tabHair", suit: "tabTop", pants: "tabLeg" };
function panel(name) {
  for (let k in panels) {
    $(k + "Panel").hidden = k !== name;
    $(panels[k]).setAttribute("aria-pressed", k === name);
  }
}
for (let k in panels) $(panels[k]).onclick = () => panel(k);
panel("hair");
const icon = surface(48, 64),
  painter = icon.getContext("2d");
for (let key of Object.keys(names)) {
  opts[key] = names[key].map((name, index) => {
    let b = document.createElement("button");
    b.title = name;
    b.setAttribute("aria-label", name);
    let swatch = key === "skin" || key === "tint";
    let v = swatch
      ? document.createElement("i")
      : key === "hair"
        ? surface(48, 44)
        : key === "pants"
          ? surface(28, 20)
          : surface(36, 29);
    if (swatch) v.style.background = "#" + (key === "skin" ? skins[index][0] : hairs[index][1]);
    b.append(v);
    $(key).append(b);
    b.onclick = () => {
      look[key] = index;
      if (key === "hair" || key === "tint") look.hat = false;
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
      if (key === "skin" || key === "tint") return;
      let t = v.getContext("2d");
      t.clearRect(0, 0, v.width, v.height);
      let o = { ...look, [key]: i, hat: false, glasses: false };
      painter.clearRect(0, 0, 48, 64);
      if (key === "pants") o.suit = 11;
      if (key !== "hair") o.hair = 0;
      witch(painter, 24, 63, o);
      if (key === "hair") t.drawImage(icon, 0, -3);
      else if (key === "pants") t.drawImage(icon, -10, -46);
      else t.drawImage(icon, -6, -33);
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
  for (let k in names) look[k] = Math.floor(Math.random() * names[k].length);
  look.hat = false;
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
  zoom = true;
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
    "Blue-Mage-" +
    [look.skin, look.hair, look.tint, look.suit, look.pants, dir, sitting ? "sit" : "stand"].join("-") +
    ".png";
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
  a.download = "Blue-Mage-48x64-front-left-right-back.png";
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
