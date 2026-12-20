import { URL } from 'url';
import { getInfo } from './handlers.js';
import { sendError } from './utils.js';

export function router(req, res) {
    const url = new URL(req.url, 'http://localhost');
    const pathname = url.pathname;
    const method = req.method;

    if (pathname === '/') {
        if (method === 'GET') {
            return getInfo(req, res);
        }

        return sendError(res, 405, 'Method not allowed', {
            Allow: 'GET'
        });
    }

    return sendError(res, 404, 'Route not found');
}