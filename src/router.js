import { URL } from 'url';

import {
    getInfo,
    getMovies,
    getMovieById,
    createMovie,
    replaceMovie,
    updateMovie,
    deleteMovie
} from './handlers.js';

import { sendError } from './utils.js';

export async function router(req, res) {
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

    if (pathname === '/api/movies') {
        if (method === 'GET') {
            return getMovies(req, res, url);
        }

        if (method === 'POST') {
            return createMovie(req, res);
        }

        return sendError(res, 405, 'Method not allowed', {
            Allow: 'GET, POST'
        });
    }

    const parts = pathname.split('/');

    if (
        parts.length === 4 &&
        parts[1] === 'api' &&
        parts[2] === 'movies' &&
        parts[3] !== ''
    ) {
        const id = parts[3];

        if (method === 'GET') {
            return getMovieById(req, res, id);
        }

        if (method === 'PUT') {
            return replaceMovie(req, res, id);
        }

        if (method === 'PATCH') {
            return updateMovie(req, res, id);
        }

        if (method === 'DELETE') {
            return deleteMovie(req, res, id);
        }

        return sendError(res, 405, 'Method not allowed', {
            Allow: 'GET, PUT, PATCH, DELETE'
        });
    }

    return sendError(res, 404, 'Route not found');
}