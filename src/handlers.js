import { sendJson, sendError } from './utils.js';
import { readAll } from './storage.js';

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

export async function getMovies(req, res, url) {
    let movies = await readAll();

    const genre = url.searchParams.get('genre');

    if (genre !== null) {
        movies = movies.filter(movie =>
            movie.genre.toLowerCase() === genre.toLowerCase()
        );
    }

    sendJson(res, 200, {
        count: movies.length,
        data: movies
    });
}

export async function getMovieById(req, res, id) {
    const movies = await readAll();

    const movie = movies.find(movie => movie.id === id);

    if (!movie) {
        return sendError(res, 404, 'Movie not found');
    }

    sendJson(res, 200, {
        data: movie
    });
}