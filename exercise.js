const express = require("express");
const cors = require("cors"); // 1. นำเข้า CORS เพื่อให้โฟลเดอร์อื่นดึงข้อมูลไปใช้ได้
const app = express();
const port = 1234;

// อนุญาตให้ทุกที่เข้าถึง API นี้ได้ (แก้ปัญหา ERR_CONNECTION_REFUSED หรือ CORS Error ในอนาคต)
app.use(cors());
// อนุญาตให้ Express อ่านข้อมูลแบบ JSON ได้ (เผื่อคุณจะทำระบบ POST ข้อมูล)
app.use(express.json());

// Mock Data
const users = [
    { id: 1, name: "Poom", lastname: "loverboy ", position: "Developer" },
    { id: 2, name: "Get", lastname: "bigbrother", position: "Frontend" },
    { id: 3, name: "Book", lastname: "pukdeepang", position: "Backend" },
    { id: 4, name: "Gap", lastname: "therapper", position: "UI/UX Designer" },
    { id: 5, name: "Tae", lastname: "param7", position: "Tech Lead" }
];

// --- Routes ---

// 1. หน้าแรก
app.get("/", (req, res) => {
    res.send("<h1>Mock API - Employee Data System</h1><p>Use /user to see all data</p>");
});

// 2. ดูพนักงานทุกคน
app.get("/user", (req, res) => {
    res.json(users);
});

// 3. ดูพนักงานรายคน (แก้จุด Bug เรื่องการเช็คตัวแปร และการส่งค่ากลับ)
app.get("/user/:id", (req, res) => {
    // ใช้ parseInt เพราะ req.params.id ที่รับมาเป็น String แต่ id ในตัวแปรเราเป็น Number
    const employee = users.find(e => e.id === parseInt(req.params.id));
    
    // ตรวจสอบว่าเจอพนักงานไหม
    if (!employee) {
        // ถ้าไม่เจอ ให้ส่ง Status 404 และข้อความบอก
        return res.status(404).json({ 
            status: "error",
            message: `User with ID ${req.params.id} not found` 
        });
    }
    
    // ถ้าเจอ ให้ส่งข้อมูลเฉพาะของคนนั้น (employee) ไม่ใช่ส่งทั้ง Array (users)
    res.json(employee);
});

// สั่งให้ Server ทำงาน
app.listen(port, () => {
    console.log(`
    ✅ Server is matching and running!
    🚀 URL: http://localhost:${port}
    📂 View all users: http://localhost:${port}/user
    🔍 View user 1: http://localhost:${port}/user/1
    `);
});