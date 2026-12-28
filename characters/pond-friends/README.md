# Pond Friends · Pixel School

[ดาวน์โหลดเดโมออฟไลน์](https://github.com/Propose34/pixelschool-but-can-change-char/raw/refs/heads/main/characters/pond-friends/Pond-Friends.html) · [ปลาคาร์ป](assets/koi) · [พญานาค](assets/naga) · [ปลากัด](assets/betta) · [น้ำกระเซ็น](assets/splash.png)

![ท่าว่ายน้ำ](Pond-swim.gif)

![ท่ากระโดดพ้นน้ำ](Pond-jump.gif)

เปิด Pond-Friends.html ได้เลย ทั้งหมดทำงานในเครื่อง เลือกปลาคาร์ป พญานาค หรือปลากัด แล้วแตะน้ำเพื่อทดลองว่าย เลือกกระโดดพ้นน้ำเพื่อลองท่าแยก หยุดภาพและเลื่อนดูทีละเฟรมได้

## ไฟล์สำหรับแมพ

assets/koi คือปลาคาร์ป, assets/betta คือปลากัด, assets/naga คือพญานาค แต่ละโฟลเดอร์มี PNG พื้นใส 4 มุมและชีตดังนี้

| ชื่อท้ายไฟล์ | เฟรม | คอลัมน์ | แถวจากบนลงล่าง | เวลาต่อเฟรม |
| --- | --- | --- | --- | --- |
| -swim.png | 48 × 64 | 12 | หน้า ซ้าย ขวา หลัง | 100 ms |
| -jump.png | 96 × 80 | 24 | ซ้าย ขวา | 75 ms |
| -jump-body.png | 96 × 80 | 24 | ซ้าย ขวา | 75 ms |

- ว่ายน้ำใช้จุดยึด (24, 36) บนภาพ อ่านจากซ้ายไปขวาแล้ววนซ้ำ ตำแหน่งเคลื่อนที่ให้แมพควบคุม
- กระโดดใช้จุดยึด (48, 61) ที่ระดับผิวน้ำ วางชีตที่จุดเดิมตลอด 1.8 วินาที วิถีโค้งอยู่ในเฟรมแล้ว ตัวจะโผล่จากฝั่งหนึ่งแล้วมุดลงอีกฝั่ง เฟรมแรกใสเพื่อเริ่มจากใต้น้ำ
- ถ้าต้องการแยกน้ำ ให้วาง assets/splash.png ทับ -jump-body.png ที่ตำแหน่ง ทิศ และเฟรมเดียวกัน ถ้าใช้ -jump.png จะมีน้ำในภาพอยู่แล้ว
- เมื่อกดดาวน์โหลดในโหมดดูครบ 3 ตัว เดโมจะต่อชุดแถวของปลาคาร์ป พญานาค และปลากัดจากบนลงล่าง

## ใช้กับ Canvas

โหลด pond.js ก่อน ใส่รหัส koi, betta หรือ naga เลขเฟรมเริ่มที่ 0

```js
const swim = PondFriends.draw('koi', 'swim', 'front', 0)
const leap = PondFriends.draw('naga', 'jump', 'right', 10)
ctx.imageSmoothingEnabled = false
ctx.drawImage(swim, 100 - 24, 90 - 36)
ctx.drawImage(leap, 200 - 48, 90 - 61)
```

พารามิเตอร์ตัวที่ห้าเลือก full, body หรือ water ได้ ควรเก็บเฟรมไว้ใช้ซ้ำตามตัวอย่างใน scene.js ถ้าจะแก้เดโมให้เปิด index.html คู่กับ pond.js, scene.js และ demo.js
