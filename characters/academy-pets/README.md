# Pixel School • Academy Pets V2

เปิด Academy-Pets.html ได้เลย ไฟล์เดียวมีทั้งภาพและโค้ด เลือกธีมกับสัตว์เลี้ยง แล้วแตะพื้นหรือเดินด้วย WASD / ลูกศร กดเดินอัตโนมัติเพื่อดูการเลี้ยวตามทาง

## ไฟล์สำหรับเกม

- assets/pets.json มี ID ชื่อไทย ชื่ออังกฤษ ประเภทการเคลื่อนไหว และตำแหน่งไฟล์ของทั้ง 17 ตัว
- ในแต่ละโฟลเดอร์มี PNG พื้นใส 4 มุม และสไปรต์ชีต idle.png กับ move.png
- ชีตขนาด 384 × 256 พิกเซล แบ่งเป็น 8 คอลัมน์ 4 แถว เรียงหน้า ซ้าย ขวา หลัง เฟรมละ 48 × 64 พิกเซล จุดยึดพื้นอยู่ที่ (24, 57) แนะนำ idle 4 fps และ move 11 fps
- ภาพสัตว์บินมีระยะลอยในเฟรมแล้ว วาดเงาแยกที่พื้น ปิด imageSmoothingEnabled และปัดพิกัดตอนวาด

## ต่อเข้ากับเกม

โหลด pets.js และ follower.js แบบ classic script แล้วสร้าง PetFollower ครั้งเดียวต่อผู้เล่น ใช้ตำแหน่งเท้าในโลกเกม หน่วยเป็นพิกเซลก่อนขยายภาพ

```js
const pet = new PetFollower(player, 36, bounds)
const idle = Pets.sheet('leaf-fox')
const move = Pets.sheet('leaf-fox', true)

function renderPet(ctx, dt) {
  pet.update(player, dt, bounds)
  ctx.imageSmoothingEnabled = false
  ctx.drawImage(pet.moving ? move : idle,
    pet.frame * 48, pet.dir * 64, 48, 64,
    Math.round(pet.x) - 24, Math.round(pet.y) - 57, 48, 64)
}
```

player ใช้ x, y, dir และ bounds ใช้ left, right, top, bottom ส่วน dt เป็นวินาที เรียกหลังอัปเดตตำแหน่งผู้เล่น ถ้าเปลี่ยนแมพให้เรียก pet.reset(player, bounds) แล้วเรียงลำดับวาดตัวละครตามค่า y

เดโมใช้พื้นที่สี่เหลี่ยมโล่ง เดินตามตำแหน่งย้อนหลังและเว้นระยะตอนกลับตัว หากมีผนังหรือสิ่งกีดขวางต้องต่อกับระบบชนและหาเส้นทางของแมพจริงอีกที

## แก้เดโม

เปิด index.html สำหรับทดสอบไฟล์แยก แก้ภาพที่ pets.js และการตามที่ follower.js ส่วน scene.js กับ demo.js ใช้แสดงสนามและเมนู ตัวผู้เล่นและฉากมาจาก chibi.js กับ landscape.js ของ Chibi Realms ในโปรเจกต์

ลำดับธีมใน Pets คือ Magic, Enchanted Forest, Space ส่วน Realms ใช้ Magic, Space, Enchanted Forest ดูตัวแปลงใน scene.js
