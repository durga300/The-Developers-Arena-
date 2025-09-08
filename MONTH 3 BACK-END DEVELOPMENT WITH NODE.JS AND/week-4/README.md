# Notes API + Tests + Frontend

Simple Express Notes API with Mocha/Chai/Supertest tests and a minimal frontend.

## Scripts

- `npm run dev` - start server with nodemon on http://localhost:3000
- `npm test` - run tests

## Endpoints

- `GET /health` -> `{ status: 'ok' }`
- `GET /api/notes` -> list notes
- `GET /api/notes/:id` -> get a note
- `POST /api/notes` -> create `{ title: string, content?: string }`
- `PUT /api/notes/:id` -> update `{ title?: string, content?: string }`
- `DELETE /api/notes/:id` -> delete

## Frontend

Open `http://localhost:3000/` after running the server.


