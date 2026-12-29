# Merchant Caravan · Pixel School

[ดาวน์โหลดเดโมออฟไลน์](https://github.com/Propose34/pixelschool-but-can-change-char/raw/refs/heads/main/characters/merchant-caravan/Merchant-Caravan.html) · [รถป่า](assets/forest) · [รถราชสำนัก](assets/royal) · [พ่อค้า](assets/merchant)

![พ่อค้าในป่า](Forest-Market.gif)

![รถม้าราชสำนัก](Royal-Travel.gif)

เปิด Merchant-Caravan.html ได้เลย เลือกรถม้าป่าดอกไม้หรือรถม้าราชสำนัก ลองกด E หรือแตะภาพตอนจอดขายของเพื่อดูคำทักทาย เลือก Merchant เพื่อดูพ่อค้าแยกตัว กดปุ่มลูกศรเพื่อหันตัว เลื่อนแถบเฟรมเพื่อตรวจท่า

## ไฟล์ที่ใช้กับแมพ

- assets/forest รถไม้หลังคาดอกไม้
- assets/royal รถสีงาช้างขอบทอง หลังคาม่วง
- assets/merchant พ่อค้าเอลฟ์ ตัวเดียวกันใช้ได้กับทั้งสองคัน

ทุกชีตมี 8 คอลัมน์และ 4 แถว เรียงจากบนลงล่างเป็นหน้า ซ้าย ขวา หลัง อ่านเฟรมจากซ้ายไปขวา พิกัดจุดยึดวัดจากมุมซ้ายบนของแต่ละเฟรม

| ไฟล์ | เฟรม | จุดยึด | เวลาต่อเฟรม |
| --- | --- | --- | --- |
| forest-park หรือ royal-park | 192 × 144 | (96, 136) | 180 ms |
| forest-travel หรือ royal-travel | 192 × 144 | (96, 136) | 115 ms |
| merchant-idle, merchant-greet | 48 × 64 | (24, 57) | 180 ms |
| merchant-walk, merchant-drive | 48 × 64 | (24, 57) | 115 ms |

ตอนเดินทางใช้ travel ได้เลย คนขับอยู่บนรถแล้ว พอจอดให้เปลี่ยนเป็น park และวาง merchant-idle หรือ merchant-greet ข้างรถ ใช้ตำแหน่งพ่อค้าเป็นจุดโต้ตอบ พ่อค้าในฉากตัวอย่างหันหน้าเข้าจอเสมอ

### เมื่อต้องการแยกชิ้น

ใช้ไฟล์ที่มีชื่อต่อท้ายตามตาราง วางทุกเลเยอร์ที่จุดเดียวกันและใช้เฟรมเดียวกัน ห้ามตัดขอบโปร่งใสแยกกัน

| ทิศ | ลำดับวาดจากล่างขึ้นบน |
| --- | --- |
| หน้า ซ้าย ขวา | wagon → driver (เฉพาะ travel) → horse → tack |
| หลัง | horse → wagon |

มุมหลังหลังคาบังคนขับกับบังเหียน แถวสุดท้ายของ driver และ tack จึงโปร่งใส ไฟล์ merchant-drive เป็นท่านั่งของ NPC เดี่ยว ใช้ driver หากต้องการคนขับที่จัดระยะตรงกับรถแล้ว

## ตัวอย่าง Canvas

โหลด caravan.js แล้ววาดที่ตำแหน่งพื้น (x, y) ตั้งค่า imageSmoothingEnabled เป็น false และเก็บเฟรมที่ใช้ซ้ำไว้ได้ตามตัวอย่างใน scene.js

```js
const frame = Math.floor(performance.now() / 115) % 8
const cart = Caravan.draw(2, frame, true, false) // ขวา, เดินทาง, รถป่า
ctx.imageSmoothingEnabled = false
ctx.drawImage(cart, x - 96, y - 136)
```

ถ้าแก้โค้ดให้เปิด index.html คู่กับไฟล์ JS ทั้งสามไฟล์ ฉากป่า ลังผลไม้ เงา และกล่องคำพูดอยู่ในเดโม ระบบ NPC ในเกมกำหนดเส้นทาง การชน และบทสนทนาเอง
