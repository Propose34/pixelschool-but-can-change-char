# Pixel School · Merchant Routes

[ดาวน์โหลดเดโมออฟไลน์](https://github.com/Propose34/pixelschool-but-can-change-char/raw/refs/heads/main/characters/npc-cycle/NPC-Cycle.html) · [Sprite sheets](assets) · [กลับไปดูพ่อค้า 3 ธีม](../academy-merchants/)

![วงจรเดินทางและเปิดร้าน](NPC-Cycle.gif)

เปิด NPC-Cycle.html ในเบราว์เซอร์ ดูวงจรอัตโนมัติหรือลองบินด้วย WASD / ลูกศร ปุ่มชื่อช่วงใช้ข้ามเวลาได้ เลื่อนแถบเพื่อหยุดดูท่า ปุ่มดาวน์โหลดใช้ตัวละครและท่าที่เลือกในช่องด้านล่าง

## ชีตแอนิเมชัน

assets/magic คือยายม่านหมอก และ assets/space คือ KIP-07 ไฟล์ PNG พื้นใส 384 × 256 px มี 8 เฟรมต่อแถว แถวจากบนลงล่างเป็น หน้า ซ้าย ขวา หลัง เฟรมละ 48 × 64 px จุดอ้างอิงพื้น (24, 57)

- launch ขึ้นไม้กวาดหรือกางไอพ่น เล่นครั้งเดียว 8 เฟรม
- fly ขี่ไม้กวาดหรือเคลื่อนด้วยไอพ่น วนซ้ำจนถึงจุดหมาย
- land ลงจอดหรือพับไอพ่น เล่นครั้งเดียว 8 เฟรม
- ทั้งสามท่าใช้ 100 ms ต่อเฟรม ระยะยกตัวรวมอยู่ในภาพแล้ว
- มี idle, walk, greet, offer และ hush สำหรับแม่มดหรือ scan สำหรับหุ่นยนต์ให้ใช้กับช่วงจอดขายของด้วย

## วางในเกม

โหลด caravan.js, merchants.js และ cycle.js ตามลำดับ หรือใช้ cycle.js กับชีต PNG โดยตรง ไม่ต้องโหลดฉากเดโม

```js
const route = MerchantCycle.make({
  start: -48, stop: 144, end: 336, ground: 144,
  shopMs: 10000, awayMs: 4000
})
function renderNPC(ctx, id, elapsedMs) {
  const npc = route.sample(id, elapsedMs)
  if (!npc.visible) return
  const frame = Merchants.draw(id, npc.d, npc.frame, npc.action)
  ctx.imageSmoothingEnabled = false
  ctx.drawImage(frame, npc.x - 24, npc.y - 57)
}
```

id รับ magic หรือ space เวลา elapsedMs คือนาฬิกาในแมพนับจากเริ่มรอบแรก ใช้ route.total อ่านความยาวรอบ ตัวอย่างเริ่มทางซ้าย จอดตรงกลาง ออกทางขวา เปลี่ยน end ให้เท่ากับ start ได้ถ้าต้องการกลับทางเดิม

ช่วงทักทาย 1.2 วินาทีและเปิดร้านจะได้ canTrade เป็น true ส่วน shopMs กำหนดเวลาเปิดร้านหลังทักทาย ใช้สถานะนี้ร่วมกับระยะห่างผู้เล่นและกติกาของเกม แยกนาฬิกาของแต่ละ NPC ได้โดยส่งเวลาเริ่มคนละค่า

ถ้าใช้สไปรต์ PNG อ่านตำแหน่งต้นทางจาก (frame × 48, d × 64) ตามไฟล์ชื่อ id-action.png วาดเงาแยกที่ x, y ใช้ alt จาก 0 ถึง 1 ปรับขนาดเงา ตัวอย่างแคชเฟรมอยู่ใน scene.js

เดโมทำงานในเครื่อง ระบบซื้อขาย การเดินหลบสิ่งกีดขวางและการซิงก์เวลาระหว่างผู้เล่นให้แมพจัดการ
