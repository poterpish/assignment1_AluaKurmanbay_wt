export function sendJson(res, status, data, headers = {}) {
    res.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8',
        ...headers
    });

    res.end(JSON.stringify(data));
}

export function sendError(res, status, message, headers = {}) {
    sendJson(res, status, {
        error: {
            status: status,
            message: message
        }
    }, headers);
}

export function parseBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';

        req.setEncoding('utf8');

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            try {
                const data = JSON.parse(body);

                if (
                    data === null ||
                    typeof data !== 'object' ||
                    Array.isArray(data)
                ) {
                    return reject(new Error('Body must be a JSON object'));
                }

                resolve(data);
            } catch (error) {
                reject(new Error('Invalid JSON'));
            }
        });

        req.on('error', reject);
    });
}

export function sendValidationError(res, details) {
    sendJson(res, 400, {
        error: {
            status: 400,
            message: 'Validation failed',
            details: details
        }
    });
}