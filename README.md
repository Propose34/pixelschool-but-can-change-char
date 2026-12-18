# Pixel School — Blue Mage V2

เดโมแต่งตัวละคร Pixel Art เขียนด้วย JavaScript และ Canvas 2D ลองเปลี่ยนทรงผม สีผม เสื้อ และกางเกงแยกกันได้ทั้งตอนเดินและตอนนั่ง

![ตัวอย่างชุดใน Blue Mage V2](examples/outfits.png)

## ลองเล่น

ดาวน์โหลด [Blue-Mage-V2.html](https://github.com/Propose34/pixelschool-but-can-change-char/raw/refs/heads/main/Blue-Mage-V2.html) แล้วเปิดในเบราว์เซอร์ได้เลย ถ้า clone repo มาแล้วให้เปิด [index.html](index.html)

- เดินด้วย WASD / ลูกศร หรือคลิกพื้น
- กด E เพื่อนั่งหรือลุก ตอนนั่งใช้ลูกศรเปลี่ยนทิศได้
- เลือกทรงผมหรือสีผมแล้วหมวกจะถอดอัตโนมัติ กดปุ่มหมวกเพื่อใส่กลับ
- กด PNG เพื่อเก็บภาพท่าปัจจุบัน หรือ Sprite Sheet เพื่อเก็บครบทั้ง 4 ทิศ

มีสีผิว 5 สี [ทรงผม 25 ทรง](examples/hair.png) สีผม 10 สี เสื้อ 12 แบบ และ [กางเกง 10 แบบ](examples/pants.png) ลุคที่เลือกจะรีเซ็ตเมื่อโหลดหน้าใหม่

## ใช้เฉพาะตัวละคร

โหลด [pixels.js](src/pixels.js) ก่อน [character.js](src/character.js) ดูตัวอย่างได้ที่ [character-only.html](examples/character-only.html)

~~~js
const ctx = document.querySelector("canvas").getContext("2d");
const avatar = { ...base(), hair: 19, tint: 6, suit: 8, pants: 4, hat: false };
witch(ctx, 24, 63, avatar);
~~~

[Sprite Sheet ตัวอย่าง](examples/Blue-Mage-48x64.png) ใช้ช่องขนาด 48 × 64 px แถวเรียงจากหน้า ซ้าย ขวา หลัง แต่ละแถวมีท่ายืน 1 เฟรม เดิน 8 เฟรม และนั่ง 1 เฟรม

## Build

แก้โค้ดใน src แล้วเปิด index.html เพื่อลองดูผล ถ้าต้องการรวมเป็นไฟล์เดียวให้รันจากโฟลเดอร์หลักด้วย Node.js

~~~sh
node tools/build.mjs
~~~

คำสั่งนี้เขียนทับ Blue-Mage-V2.html ทุกครั้ง

[เอกสาร Before / After](docs/Pixel-School-Before-After.docx) เป็นบันทึกตอนทำต้นแบบ V1 และออกแบบแมพ
