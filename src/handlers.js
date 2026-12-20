import { sendJson } from './utils.js';

export function getInfo(req, res) {
    sendJson(res, 200, {
        fullName: 'Alua Kurmanbay',
        group: 'SE-2535',
        variant: 2,
        resource: 'Movies',
        endpoints: [
            'GET /',
            'GET /api/movies',
            'GET /api/movies/:id',
            'POST /api/movies',
            'PUT /api/movies/:id',
            'PATCH /api/movies/:id',
            'DELETE /api/movies/:id'
        ]
    });
}