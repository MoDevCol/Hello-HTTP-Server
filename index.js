const http = require('http');
const server = http.createServer((req, res) => {
console.log(req.url);
    res.writeHead(200, { 'Content-Type': 'text/plain' });

res.end("Hello World");
    });  
const Port =8080;
server.listen(Port, () => {
  console.log(`Server running at http://localhost:${Port}/`);
});
