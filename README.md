# Todo List Application

แอปพลิเคชัน Todo List ตามโจทย์ข้อที่ 1 — Frontend เป็น **Vue.js 3** + TypeScript (Vite)
และ Backend เป็น RESTful API Server ด้วย **AdonisJS 5** + TypeScript เชื่อมต่อกับฐานข้อมูล MariaDB

```
todo-app/
├── backend/     RESTful API server (AdonisJS 5 + Lucid ORM + MariaDB)
├── frontend/    Todo List UI (Vue.js 3 + TypeScript + Vite)
├── docker-compose.yml   สำหรับรัน MariaDB ในเครื่อง (ถ้าใช้ Docker)
└── postman_collection.json   ชุดทดสอบ API ด้วย Postman
```

## คุณสมบัติ

- เพิ่ม / ลบ / แก้ไข / ทำเครื่องหมายเสร็จสิ้น รายการ todo (CRUD ครบ)
- ข้อมูลถูกเก็บใน MariaDB ผ่าน RESTful API — รีเฟรชหน้าเว็บแล้วข้อมูลยังอยู่
- ออกแบบ Responsive รองรับทั้ง Mobile และ Web
- มีชุดทดสอบ API (`postman_collection.json`) พร้อมใช้กับ Postman

## เริ่มต้นใช้งาน

### 1. เตรียมฐานข้อมูล MariaDB

**วิธีที่ง่ายที่สุดบน Windows: ใช้ XAMPP**

1. ดาวน์โหลด XAMPP จาก https://www.apachefriends.org/ แล้วติดตั้ง (มี MariaDB + phpMyAdmin ให้พร้อม)
2. เปิดโปรแกรม **XAMPP Control Panel** → กด **Start** ที่แถว **MySQL** (จริง ๆ คือ MariaDB)
3. เปิดเบราว์เซอร์ไปที่ `http://localhost/phpmyadmin`
4. ไปแท็บ **SQL** แล้ววางคำสั่งนี้ กด **Go**:

```sql
CREATE DATABASE todo_db;
CREATE USER 'todo_user'@'localhost' IDENTIFIED BY 'todo_password';
GRANT ALL PRIVILEGES ON todo_db.* TO 'todo_user'@'localhost';
FLUSH PRIVILEGES;
```

**หรือถ้าใช้ Docker:**

```bash
docker compose up -d
```

จะได้ MariaDB ที่ `localhost:3306` (user: `todo_user`, password: `todo_password`, database: `todo_db`)

### 2. รัน Backend (RESTful API Server — AdonisJS 5)

```bash
cd backend
cp .env.example .env   # แก้ค่าตามฐานข้อมูลของคุณถ้าจำเป็น (DB_USER/DB_PASSWORD)
npm install
node ace migration:run   # สร้างตาราง todos
npm run dev
```

API จะรันที่ **`http://localhost:3333`** (คนละ port กับ Express เดิม — AdonisJS ใช้ port 3333 เป็นค่า default)

ทดสอบว่าเซิร์ฟเวอร์ทำงาน: `GET http://localhost:3333/api/health`

**คำสั่ง Ace ที่มีประโยชน์:**
```bash
node ace migration:run       # รัน migration สร้างตาราง
node ace migration:status    # เช็คสถานะ migration
node ace migration:rollback  # ย้อนกลับ migration ล่าสุด
node ace list:routes         # ดูรายการ route ทั้งหมด
```

### 3. รัน Frontend (Vue.js 3)

```bash
cd frontend
cp .env.example .env   # ค่าเริ่มต้นชี้ไปที่ http://localhost:3333/api อยู่แล้ว
npm install
npm run dev
```

เปิดเบราว์เซอร์ที่ `http://localhost:5173`

## API Endpoints (CRUD)

Base URL: `http://localhost:3333/api`

| Method | Endpoint                | URL เต็ม (ตัวอย่าง)                            | รายละเอียด                          |
|--------|--------------------------|-------------------------------------------------|--------------------------------------|
| GET    | `/api/todos`             | `http://localhost:3333/api/todos`               | ดึงรายการ todo ทั้งหมด               |
| GET    | `/api/todos/:id`         | `http://localhost:3333/api/todos/1`             | ดึงรายการ todo รายการเดียว           |
| POST   | `/api/todos`             | `http://localhost:3333/api/todos`               | สร้างรายการใหม่ — body: `{ "title": "..." }` |
| PUT    | `/api/todos/:id`         | `http://localhost:3333/api/todos/1`             | แก้ไขรายการ — body: `{ "title"?, "is_done"? }` |
| PATCH  | `/api/todos/:id/toggle`  | `http://localhost:3333/api/todos/1/toggle`      | สลับสถานะเสร็จ/ไม่เสร็จ              |
| DELETE | `/api/todos/:id`         | `http://localhost:3333/api/todos/1`             | ลบรายการ                             |

นำเข้า `postman_collection.json` เข้า Postman เพื่อทดสอบ endpoint ทั้งหมดได้ทันที (base URL: `http://localhost:3333/api`)

> **หมายเหตุ:** ถ้าเปิด Postman แล้ว URL ในคำขอขึ้นเป็น `{{base_url}}/api/todos` หรือกด Send แล้วเจอ
> `Error: Invalid URI "http://api/todos"` ให้เลือก **Environment** ที่มากับ collection นี้ที่มุมขวาบน
> (dropdown ที่เขียนว่า "No environment") ก่อนกด Send มิฉะนั้นให้พิมพ์ URL เต็มแทน เช่น
> `http://localhost:3333/api/todos`

## Build สำหรับ production

```bash
# Backend
cd backend && npm run build
cd build && npm ci --production && node server.js

# Frontend
cd frontend && npm run build   # ไฟล์ static อยู่ใน frontend/dist
```

## เทคโนโลยีที่ใช้

- **Frontend:** Vue.js 3 (Composition API), TypeScript, Vite
- **Backend:** AdonisJS 5, TypeScript, Lucid ORM
- **Database:** MariaDB (ผ่าน `mysql2` driver)

## หมายเหตุด้านความเข้ากันได้

โปรเจกต์นี้ใช้ AdonisJS 5 ซึ่งเป็นเวอร์ชันที่ pin TypeScript ไว้ที่ `~4.6` — ไฟล์ `package.json`
ของ backend ได้ pin เวอร์ชัน `@types/node` ไว้ที่ `16.9.1` แบบตายตัว (ไม่ใช้ `^`) เพื่อป้องกันปัญหา
TypeScript คอมไพล์ไม่ผ่านจาก syntax ใหม่ในไฟล์ type ของ Node.js เวอร์ชันหลังจากนี้ **ไม่ควรอัปเกรด
แพ็กเกจนี้โดยไม่เปลี่ยน TypeScript เวอร์ชันตามไปด้วย**