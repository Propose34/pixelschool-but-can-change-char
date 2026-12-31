# Sky Guardians · Pixel School

เปิด Sky-Guardians.html ในเบราว์เซอร์ได้เลย สลับนกฟีนิกซ์กับวาฬกาแล็กซีได้ที่มุมบน ใช้ WASD ปุ่มลูกศร หรือแตะฉากเพื่อเคลื่อนที่ กดหยุดแล้วเลือกภาพด้านล่างเพื่อดูทีละเฟรม ปุ่ม PNG บันทึกเฟรมปัจจุบัน ส่วน Sprite sheet บันทึกท่าปัจจุบันครบ 4 ทิศตามตัวเลือกเอฟเฟกต์

## ไฟล์ที่ใช้ในเกม

- assets/phoenix และ assets/galaxy-whale มีภาพ PNG พื้นใส 4 ทิศ และชีต idle.png, move.png, idle-fx.png, move-fx.png
- idle เป็นท่าลอยอยู่กับที่ ส่วน move เป็นท่าบินหรือว่ายน้ำ ไฟล์ลงท้าย -fx รวมประกายไฟหรือละอองดาว
- ชีตกว้าง 1536 สูง 320 พิกเซล เฟรมละ 96 × 80 พิกเซล จุดยึดกลางภาพ (48, 40) คอลัมน์ 0–15 เล่นวน แถวบนลงล่างเรียง หน้า ซ้าย ขวา หลัง
- ท่าลอยใช้ 125 ms ต่อเฟรม ฟีนิกซ์บินใช้ 75 ms วาฬว่ายใช้ 100 ms ตัวเกมควบคุมตำแหน่งบนแมพเอง
- ถ้าใช้โค้ด วาดด้วย guardians.js ได้โดยไม่ต้องโหลด PNG แนะนำเก็บชีตไว้ใช้ซ้ำ

```js
const whale = Guardians.sheet('galaxy-whale', 'move', true)
function renderWhale(ctx, x, y, timeMs, direction) {
  const col = Math.floor(timeMs / 100) % 16
  const row = Guardians.dirs.indexOf(direction)
  ctx.imageSmoothingEnabled = false
  ctx.drawImage(whale, col * 96, row * 80, 96, 80,
    Math.round(x) - 48, Math.round(y) - 40, 96, 80)
}
renderWhale(ctx, 120, 74, performance.now(), 'right')
```

เปิด index.html เพื่อทดสอบหลังแก้โค้ดแยกไฟล์ ตัวละครอยู่ใน guardians.js ฉากอยู่ใน sky.js และปุ่มกับการบังคับอยู่ใน demo.js ชุดนี้แยกจาก Academy Pets และไม่ได้เชื่อมกับระบบผู้เล่นในเว็บจริง
