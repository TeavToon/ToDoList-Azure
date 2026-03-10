# 📝 My To-Do List App on Azure

โปรเจกต์เว็บแอปพลิเคชัน To-Do List สไตล์มินิมอล พัฒนาด้วย HTML, CSS และ Vanilla JavaScript โค้ดคลีน แยกไฟล์ชัดเจน มาพร้อมระบบ LocalStorage ช่วยบันทึกข้อมูลไม่ให้สูญหายเมื่อรีเฟรชหน้าเว็บ และได้ทำการ Deploy ขึ้น **Microsoft Azure** เพื่อใช้งานจริง

🚀 **Live Demo:** [เข้าสู่เว็บไซต์คลิกที่นี่](https://to-do-list-azure.azurewebsites.net/)

## 🛠 เทคโนโลยีที่ใช้ (Tech Stack)
* **Frontend:** HTML5, CSS3 (เขียนเองไม่พึ่ง Framework) และ JavaScript (ES6 / Vanilla JS)
* **Storage:** LocalStorage API (สำหรับบันทึกข้อมูลลงในเบราว์เซอร์ของผู้ใช้)
* **Design:** ใช้งานฟอนต์ Google Fonts (Prompt)
* **Deployment:** Microsoft Azure App Service

## ✨ ฟีเจอร์หลัก (Features)
* **Add & Delete Tasks:** เพิ่มรายการสิ่งที่ต้องทำ และกดกากบาทลบออกได้เมื่อไม่ต้องการ
* **Mark as Completed:** กดคลิกที่ข้อความเพื่อขีดฆ่า แสดงสถานะว่างานนั้นทำเสร็จแล้ว
* **Data Persistence:** ใช้ LocalStorage บันทึกข้อมูลอัตโนมัติ ปิดเบราว์เซอร์หรือรีเฟรชหน้าเว็บข้อมูลก็ไม่หาย
* **Modern UI:** ดีไซน์สวยงาม โทนสี Gradient สบายตา พร้อมแอนิเมชัน (Hover effects) เพิ่มความลื่นไหลในการใช้งาน

## 🚀 การติดตั้งและรันโปรเจกต์ในเครื่อง (Local Development)

เนื่องจากโปรเจกต์นี้ทำงานบนฝั่ง Client-side ทั้งหมด คุณจึงสามารถเปิดใช้งานได้ง่ายๆ:
1. **ดาวน์โหลดโค้ด** ทั้งหมดลงในเครื่องของคุณ
2. **เปิดไฟล์** `index.html` ด้วยเว็บเบราว์เซอร์ที่คุณถนัด (เช่น Chrome, Edge, Firefox, Safari) 
3. *ทางเลือกเสริม:* หากใช้งาน VS Code สามารถคลิกขวาแล้วเลือกรันผ่าน **Live Server** ได้เลย

## 📂 โครงสร้างไฟล์ (File Structure)

```text
📁 To-Do-List
├── 📄 index.html   # ไฟล์โครงสร้างหน้าเว็บหลัก
├── 📄 style.css    # ไฟล์จัดการสีสันและหน้าตาเว็บ
└── 📄 script.js    # ไฟล์จัดการการทำงานและบันทึกข้อมูล
