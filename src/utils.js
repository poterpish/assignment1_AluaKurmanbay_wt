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