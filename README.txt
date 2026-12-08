เว็บแอป "รายงานไฟป่า หมอกควัน PM2.5 จังหวัดพิษณุโลก"
==================================================
หน้ารายงานประจำวัน + อินโฟ A4 + ข้อความไลน์ ดึงข้อมูลจากระบบ PHITSANULOK FIRE & AIR (ลิงก์ ?format=report) ทุกครั้งที่เปิด
ข้อความสถานการณ์ภัยและรูป (ข้อ 4) เก็บในเครื่องที่กรอกเท่านั้น

ไฟล์ในโฟลเดอร์
- index.html            หน้าเว็บทั้งหมด
- config.js             ลิงก์เว็บแอป Apps Script (แก้ที่นี่ถ้าลิงก์เปลี่ยน)
- manifest.webmanifest  ชื่อและไอคอนแอปสำหรับติดตั้ง
- sw.js                 เก็บหน้าเว็บไว้ในเครื่อง เปิดได้เร็ว
- icons/                ไอคอนแอป
- seal.png ddpm.png gov-cut.png hd-bg.jpg bg-blur.jpg   รูปในอินโฟ

ขึ้นเว็บด้วย GitHub Pages (ทำครั้งเดียว)
1) เข้า github.com ด้วยบัญชี ddpm782-ux → New repository → ตั้งชื่อ plk-fire-report → Public → Create repository
2) กด "uploading an existing file" → ลากไฟล์ทั้งหมดในโฟลเดอร์นี้ (รวมโฟลเดอร์ icons) ลงไป → Commit changes
3) Settings → Pages → Source: Deploy from a branch → Branch: main / (root) → Save
4) รอ 1–2 นาที จะได้ลิงก์ https://ddpm782-ux.github.io/plk-fire-report/

ติดตั้งไอคอน
- iPhone/iPad (Safari): ปุ่มแชร์ → เพิ่มไปยังหน้าจอโฮม
- Android (Chrome): เมนู ⋮ → ติดตั้งแอป / เพิ่มลงในหน้าจอหลัก
- คอมพิวเตอร์ (Chrome/Edge): ไอคอนติดตั้งท้ายช่องที่อยู่ หรือ เมนู ⋮ → บันทึกและแชร์ → ติดตั้งหน้าเว็บเป็นแอป

แก้ไขภายหลัง: แก้ไฟล์ใน GitHub แล้ว Commit · ถ้าเครื่องผู้ใช้ยังเห็นหน้าเก่า ให้เปิดแอปใหม่ 1–2 ครั้ง
