# Forest Friends · Pixel School

![Forest Friends](Forest-Friends.gif)

[ดาวน์โหลดเดโมออฟไลน์](https://github.com/Propose34/pixelschool-but-can-change-char/raw/refs/heads/main/characters/forest-friends/Forest-Friends.html) · [ไฟล์แยกตามตัว](assets)

เปิด Forest-Friends.html ในเบราว์เซอร์ได้เลย ถ้าจะแก้โค้ดให้เปิด index.html คู่กับไฟล์ JS ทั้งสามไฟล์

เลือกสัตว์แล้วแตะพื้นหรือใช้ WASD / ปุ่มลูกศร เลือกทิศกับท่าที่ต้องการแล้วกดหยุดภาพเพื่อเซฟเฟรมเดียวเป็น PNG หรือกด Sprite sheet เพื่อเก็บท่านั้นครบสี่ทิศ

## ไฟล์สำหรับแมพ

ใน assets แยกโฟลเดอร์ไว้ตามตัว แต่ละตัวมี PNG พื้นใสสี่มุมกับสองชีต

| ตัว | ท่าพัก | ท่าเคลื่อนที่ |
| --- | --- | --- |
| ลิง | monkey-idle.png | monkey-walk.png |
| จิ้งจอก | fox-idle.png | fox-walk.png |
| กระต่าย | rabbit-idle.png | rabbit-hop.png |
| กวาง | fawn-idle.png | fawn-walk.png |
| นกฮูก | owl-idle.png | owl-fly.png |

- ชีต 384 × 256 px แบ่งเป็น 8 คอลัมน์ × 4 แถว เฟรมละ 48 × 64 px
- แถวจากบนลงล่างคือ หน้า ซ้าย ขวา หลัง อ่านแต่ละแถวจากซ้ายไปขวาแล้ววนซ้ำ
- ท่าพัก 215 ms ต่อเฟรม ท่าเคลื่อนที่ 105 ms ต่อเฟรม
- จุดอ้างอิงพื้น (24, 57) วัดจากมุมซ้ายบนของเฟรม กระต่ายกับนกฮูกมีระยะยกตัวอยู่ในเฟรมแล้ว วางเงาที่พื้นแยกได้เลย

## ใช้กับ Canvas

โหลด animals.js ก่อน ใช้เลขทิศ 0–3 ตามลำดับแถว เลขเฟรม 0–7 และ true สำหรับท่าเคลื่อนที่

```js
const frame = ForestFriends.draw('monkey', 2, 0, true)
ctx.imageSmoothingEnabled = false
ctx.drawImage(frame, Math.round(x) - 24, Math.round(y) - 57)
```

ถ้าใช้หลายตัวให้เก็บเฟรมไว้ใช้ซ้ำตามตัวอย่างใน demo.js ส่วน forest.js วาดฉากสำหรับลองสเกลเท่านั้น
