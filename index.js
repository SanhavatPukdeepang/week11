const express = require("express");
const app = express(); 
const port = 5050; // เปลี่ยนเป็น 5050 ตามที่คุณตั้งล่าสุด

const user = [
    { id: "1", name: "Poom", jsdNumber: "39", genmate: "G" },
    { id: "2", name: "Get", jsdNumber: "34", genmate: "G" },
    { id: "3", name: "Book", jsdNumber: "29", genmate: "G" },
    { id: "4", name: "Gap", jsdNumber: "35", genmate: "G" },
    { id: "5", name: "Taa", jsdNumber: "40", genmate: "G" }
];

app.get("/", (req, res) => {
    res.send("Hello goose goose duck");
});

app.get("/user", (req, res) => {
    res.send(user);
});

app.listen(port, () => {
    // แก้ไขตรงนี้เพื่อให้แสดงเลข port ถูกต้อง
    console.log(`Server running on http://localhost:${port} 🌍`);
});