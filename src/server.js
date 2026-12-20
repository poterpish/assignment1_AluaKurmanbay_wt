import http from 'http';

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8'
    });

    res.end(JSON.stringify({
        message: 'Movies API is running'
    }));
});

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});