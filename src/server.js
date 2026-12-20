import http from 'http';
import { router } from './router.js';
import { sendError } from './utils.js';

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
    const start = Date.now();

    res.on('finish', () => {
        const timestamp = new Date().toISOString();
        const duration = Date.now() - start;

        console.log(
            `[${timestamp}] ${req.method} ${req.url} ${res.statusCode} - ${duration}ms`
        );
    });

    try {
        await router(req, res);
    } catch (error) {
        console.error(error);

        if (!res.headersSent) {
            sendError(res, 500, 'Internal server error');
        } else {
            res.end();
        }
    }
});

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});