const http = require("http");
const port = 5000;

// ต้องอยู่นอกสุดแบบนี้เท่านั้น!
const user = [
    {
        id:"1",
        name: "Poom",
        jsdNumber: "39",
        genmate: "G",
    },
    {
        id: "2",
        name: "Get",
        jsdNumber:"34",
        genmate: "G",
    },
    {
        id: "3",
        name:"Book",
        jsdNumber:"29",
        genmate: "G",
    },
    {
        id: "4",
        name: "Gap",
        jsdNumber:"35",
        genmate: "G",
    },
    {
        id:"5",
        name:"Taa",
        jsdNumber: "40",
        genmate: "G",
    },
]

const server = http.createServer((req, res) => {




    if (req.method === "GET") {
        if (req.url === "/") {
            res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
            res.end("<h1>สมาชิกชาว Group G</h1>");
        } 
        else if (req.url === '/user') {
            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify(user));
        } 
        else if (req.url === "/random") { // <--- เช็ค URL ตรงนี้ดีๆ นะครับ
            const randomIndex = Math.floor(Math.random() * user.length);
            const randomItem = user[randomIndex];
            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify({ message: "สุ่มได้ชื่อ:", data: randomItem }));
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