# Assignment 1 — Movies REST API

## Student Information

- Full Name: Alua Kurmanbay
- Group: SE-2535
- Variant: 2
- Resource: Movies

## Project Description

This project is a RESTful Movies API built with native Node.js.
It allows users to create, retrieve, update, filter and delete
movie records.

The API uses the built-in HTTP module without Express.js.
Movie records are stored in a local JSON file.

## Technologies

- Node.js
- JavaScript (ES Modules)
- HTTP module
- fs/promises
- async/await
- JSON
- Git and GitHub
- Postman

## Requirements

- Node.js 22 LTS or newer LTS version
- npm
- Git
- Postman for API testing

## Installation

Clone the repository:

```bash
git clone https://github.com/poterpish/assignment1_AluaKurmanbay_wt.git
cd assignment1_AluaKurmanbay_wt
```

## Running the Server

Start the server:

```bash
npm start
```

Development mode:

```bash
npm run dev
```

The server runs at:

http://localhost:3000

## Project Structure

```text
assignment1_AluaKurmanbay_wt/
├── data/
│   └── movies.json
├── postman/
│   └── Movies_API.postman_collection.json
├── src/
│   ├── handlers.js
│   ├── router.js
│   ├── server.js
│   ├── storage.js
│   ├── utils.js
│   └── validate.js
├── .gitignore
├── package.json
└── README.md
```

## API Endpoints

| Method | Endpoint | Description | Success Status |
|--------|----------|-------------|----------------|
| GET | / | API information | 200 |
| GET | /api/movies | Get all movies | 200 |
| GET | /api/movies/:id | Get movie by ID | 200 |
| POST | /api/movies | Create a movie | 201 |
| PUT | /api/movies/:id | Replace a movie | 200 |
| PATCH | /api/movies/:id | Update a movie | 200 |
| DELETE | /api/movies/:id | Delete a movie | 204 |

## Movie Data Model

| Field | Type | Description |
|-------|------|-------------|
| id | string | Automatically generated UUID |
| title | string | Movie title |
| genre | string | Movie genre |
| year | number | Release year |
| rating | number | Movie rating |
| createdAt | string | Creation timestamp |
| updatedAt | string | Last update timestamp |

## Example Requests

### Get API Information

```bash
curl http://localhost:3000/
```

### Get All Movies

```bash
curl http://localhost:3000/api/movies
```

### Filter Movies by Genre

```bash
curl "http://localhost:3000/api/movies?genre=Sci-Fi"
```

### Get Movie by ID

```bash
curl http://localhost:3000/api/movies/MOVIE_ID
```

### Create a Movie

```bash
curl -i -X POST http://localhost:3000/api/movies \
-H "Content-Type: application/json" \
-d '{"title":"Avatar","genre":"Sci-Fi","year":2009,"rating":7.9}'
```

### Replace a Movie

```bash
curl -i -X PUT http://localhost:3000/api/movies/MOVIE_ID \
-H "Content-Type: application/json" \
-d '{"title":"Interstellar","genre":"Sci-Fi","year":2014,"rating":8.7}'
```

### Partially Update a Movie

```bash
curl -i -X PATCH http://localhost:3000/api/movies/MOVIE_ID \
-H "Content-Type: application/json" \
-d '{"rating":9.0}'
```

### Delete a Movie

```bash
curl -i -X DELETE http://localhost:3000/api/movies/MOVIE_ID
```

Replace MOVIE_ID with an existing movie UUID.

## Validation

The API validates incoming movie data.

- Title must be a non-empty string.
- Genre must be a non-empty string.
- Year must be a valid integer.
- Rating must be a number between 0 and 10.
- Invalid JSON requests are rejected.
- PUT replaces the movie data.
- PATCH updates selected fields.

## HTTP Status Codes

| Status | Description |
|--------|-------------|
| 200 OK | Successful request |
| 201 Created | Movie successfully created |
| 204 No Content | Movie successfully deleted |
| 400 Bad Request | Invalid JSON or validation error |
| 404 Not Found | Movie or route not found |
| 405 Method Not Allowed | Unsupported HTTP method |
| 500 Internal Server Error | Unexpected server error |

## Error Response Example

```json
{
  "error": {
    "status": 404,
    "message": "Movie not found"
  }
}
```

## Data Persistence

Movie records are stored in data/movies.json.

The application uses asynchronous file operations through
fs/promises to read and write movie records.

Changes made through POST, PUT, PATCH and DELETE requests
are saved to the JSON file.

## Request Logging

The server implements HTTP request logging to help monitor
requests and debug the application.

## Postman Testing

The Postman collection is located at:

postman/Movies_API.postman_collection.json

To run the tests:

1. Start the Node.js server.
2. Open Postman.
3. Import the collection JSON file.
4. Open Collection Runner.
5. Run all 12 requests in their original order.

### Test Results

- Total requests: 12
- Total automated tests: 13
- Passed: 13
- Failed: 0
- Errors: 0

The collection tests CRUD operations, genre filtering,
invalid JSON, validation errors, missing movies and
unsupported HTTP methods.

## Author

Alua Kurmanbay

SE-2535 | Variant 2 | Movies API