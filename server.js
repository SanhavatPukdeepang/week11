const http = require("http");
const port = 3030;

// ต้องอยู่นอกสุดแบบนี้เท่านั้น!
const menu = [
    { name: 'ข้าวผัด', price: 50, id: 1 },
    { name: 'ผัดกระเพรา', price: 60, id: 2 },
    { name: 'ผัดซีอิ๊ว', price: 55, id: 3 }
];

const server = http.createServer((req, res) => {
    if (req.method === "GET") {
        if (req.url === "/") {
            res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
            res.end("<h1>ยินดีต้อนรับสู่ JSD</h1>");
        } 
        else if (req.url === '/menu') {
            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify(menu));
        } 
        else if (req.url === "/random") { // <--- เช็ค URL ตรงนี้ดีๆ นะครับ
            const randomIndex = Math.floor(Math.random() * menu.length);
            const randomItem = menu[randomIndex];
            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify({ message: "สุ่มได้เมนู:", data: randomItem }));
        } 
        else {
            res.writeHead(404);
            res.end("Not Found");
        }
    }
});

server.listen(port, () => {
    console.log(`Server is running at http://localhost:${port} 🌍`);
});