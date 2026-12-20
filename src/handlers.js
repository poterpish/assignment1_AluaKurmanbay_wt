import { randomUUID } from 'crypto';

import {
    sendJson,
    sendError,
    parseBody,
    sendValidationError
} from './utils.js';

import { readAll, writeAll } from './storage.js';
import { validateMovie } from './validate.js';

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

export async function createMovie(req, res) {
    let body;

    try {
        body = await parseBody(req);
    } catch (error) {
        return sendError(res, 400, error.message);
    }

    const { errors, movie } = validateMovie(body);

    if (errors.length > 0) {
        return sendValidationError(res, errors);
    }

    const movies = await readAll();

    const now = new Date().toISOString();

    const newMovie = {
        id: randomUUID(),
        ...movie,
        createdAt: now,
        updatedAt: now
    };

    movies.push(newMovie);

    await writeAll(movies);

    sendJson(res, 201, {
        data: newMovie
    }, {
        Location: `/api/movies/${newMovie.id}`
    });
}

export async function replaceMovie(req, res, id) {
    let body;

    try {
        body = await parseBody(req);
    } catch (error) {
        return sendError(res, 400, error.message);
    }

    const movies = await readAll();

    const index = movies.findIndex(movie => movie.id === id);

    if (index === -1) {
        return sendError(res, 404, 'Movie not found');
    }

    const { errors, movie } = validateMovie(body);

    if (errors.length > 0) {
        return sendValidationError(res, errors);
    }

    const updatedMovie = {
        id: movies[index].id,
        ...movie,
        createdAt: movies[index].createdAt,
        updatedAt: new Date().toISOString()
    };

    movies[index] = updatedMovie;

    await writeAll(movies);

    sendJson(res, 200, {
        data: updatedMovie
    });
}

export async function updateMovie(req, res, id) {
    let body;

    try {
        body = await parseBody(req);
    } catch (error) {
        return sendError(res, 400, error.message);
    }

    const movies = await readAll();

    const index = movies.findIndex(movie => movie.id === id);

    if (index === -1) {
        return sendError(res, 404, 'Movie not found');
    }

    const { errors, movie } = validateMovie(body, true);

    if (errors.length > 0) {
        return sendValidationError(res, errors);
    }

    const updatedMovie = {
        ...movies[index],
        ...movie,
        updatedAt: new Date().toISOString()
    };

    movies[index] = updatedMovie;

    await writeAll(movies);

    sendJson(res, 200, {
        data: updatedMovie
    });
}

export async function deleteMovie(req, res, id) {
    const movies = await readAll();

    const index = movies.findIndex(movie => movie.id === id);

    if (index === -1) {
        return sendError(res, 404, 'Movie not found');
    }

    movies.splice(index, 1);

    await writeAll(movies);

    res.writeHead(204);
    res.end();
}