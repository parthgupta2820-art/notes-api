# Notes API

A simple REST API for creating, reading, updating, and deleting notes, built with Node.js and Express. Notes are stored in memory.

## Getting started

```bash
npm install
npm run dev
```

The server runs at `http://localhost:3000`.

## Endpoints

| Method | Route | Description |
|---|---|---|
| POST | `/notes` | Create a note |
| GET | `/notes` | List all notes |
| GET | `/notes/:id` | Get one note |
| PUT | `/notes/:id` | Update a note |
| DELETE | `/notes/:id` | Delete a note |

## Example

```bash
curl -X POST http://localhost:3000/notes \
  -H "Content-Type: application/json" \
  -d '{"title":"First note","content":"Hello"}'
```

## Tech stack

Node.js, Express