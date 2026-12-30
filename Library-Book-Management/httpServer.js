
import http from 'http';

const PORT = 3000;

// Create HTTP server
const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });

    res.end(`
        <h1>Welcome to Library Book Management System</h1>
        <p>Node.js HTTP Server is running successfully!</p>
    `);
});

// Start server
server.listen(PORT, () => {
    console.log(`HTTP Server running at http://localhost:${PORT}`);
});
