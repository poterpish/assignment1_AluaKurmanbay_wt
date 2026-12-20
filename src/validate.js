export function validateMovie(data, partial = false) {
    const errors = [];
    const movie = {};

    const currentYear = new Date().getFullYear();

    if (!partial || 'title' in data) {
        if (typeof data.title !== 'string' ||
            data.title.trim() === '') {
            errors.push('title must be a non-empty string');
        } else {
            movie.title = data.title.trim();
        }
    }

    if (!partial || 'genre' in data) {
        if (typeof data.genre !== 'string' ||
            data.genre.trim() === '') {
            errors.push('genre must be a non-empty string');
        } else {
            movie.genre = data.genre.trim();
        }
    }

    if (!partial || 'year' in data) {
        if (!Number.isInteger(data.year) ||
            data.year < 1888 ||
            data.year > currentYear) {
            errors.push(
                `year must be an integer between 1888 and ${currentYear}`
            );
        } else {
            movie.year = data.year;
        }
    }

    if (!partial || 'rating' in data) {
        if (typeof data.rating !== 'number' ||
            !Number.isFinite(data.rating) ||
            data.rating < 0 ||
            data.rating > 10) {
            errors.push('rating must be a number between 0 and 10');
        } else {
            movie.rating = data.rating;
        }
    }

    return { errors, movie };
}