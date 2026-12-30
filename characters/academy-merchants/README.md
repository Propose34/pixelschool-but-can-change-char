# Academy Merchants · Pixel School

[ดาวน์โหลดเดโมออฟไลน์](https://github.com/Propose34/pixelschool-but-can-change-char/raw/refs/heads/main/characters/academy-merchants/Academy-Merchants.html) · [Sprite sheets](assets) · [ดูท่าบินและวงจรเปิดร้าน](../npc-cycle/)

![พ่อค้าแต่ละธีม](Academy-Merchants.gif)

เปิด Academy-Merchants.html ในเบราว์เซอร์ เลือกแม่มด หุ่นยนต์ หรือพ่อค้าเอลฟ์ กด E เพื่อดูตัวอย่างบทพูด กดลูกศรเพื่อหันตัว ปุ่ม PNG เก็บเฟรมปัจจุบัน ส่วน Sprite sheet เก็บท่าที่เลือกครบ 4 ทิศ

## ไฟล์สำหรับแมพ

| โฟลเดอร์ | ตัวละคร | ท่าเฉพาะ |
| --- | --- | --- |
| assets/magic | ยายม่านหมอก | offer ยกขวดยา และ hush ยกนิ้วจุ๊ ๆ |
| assets/space | KIP-07 | offer ยื่นชิป และ scan สแกน |
| assets/forest | พ่อค้าเอลฟ์จาก Merchant Caravan | ใช้รถม้าป่าดอกไม้เดิม |

ทุกตัวมี idle, walk และ greet หุ่นยนต์ลอยตัวแทนการเดิน แต่ใช้ชื่อไฟล์ walk เพื่อให้สลับตัวละครในระบบเดียวกันได้

- ไฟล์ท่าละ 384 × 256 px พื้นใส แบ่งเป็น 8 คอลัมน์ 4 แถว เฟรมละ 48 × 64 px
- อ่านจากซ้ายไปขวา แถวจากบนลงล่างเป็น หน้า ซ้าย ขวา หลัง จุดวางพื้น (24, 57) ทุกตัว หุ่นยนต์มีระยะลอยอยู่ในเฟรมแล้ว
- เริ่มที่ 115 ms ต่อเฟรมสำหรับเดิน และ 170 ms สำหรับท่าอื่น ๆ
- ฉาก ลังข้างร้าน และข้อความเป็นส่วนของเดโม รถม้าใช้ caravan.js ชุดเดิม เฟรมของพ่อค้าเอลฟ์แยกจากรถแล้ว

## โค้ด

เปิด index.html คู่กับไฟล์ JS เพื่อแก้เดโม หากใช้แค่ตัวละครให้โหลด caravan.js แล้วจึงโหลด merchants.js

```js
const frame = Merchants.draw('magic', 0, 3, 'offer')
ctx.imageSmoothingEnabled = false
ctx.drawImage(frame, Math.round(x) - 24, Math.round(y) - 57)
```

ควรเก็บเฟรมที่ใช้ซ้ำไว้เหมือน frameFor ใน scene.js หรือโหลดชีต PNG โดยตรง ข้อความตัวอย่างอยู่ใน demo.js ฝั่งเกมเป็นผู้กำหนดตำแหน่ง NPC ระยะโต้ตอบ และระบบซื้อขายเอง
