# Notes API

A simple REST API for creating, reading, updating, and deleting notes, built with Node.js and Express. Notes are saved in a local `notes.json` file, so they survive server restarts.

## Getting started

```bash
npm install
npm run dev
```

The server runs at `http://localhost:3000`. The `notes.json` file is created automatically when you add your first note.

## Endpoints

| Method | Route | Description | Success code |
|---|---|---|---|
| POST | `/notes` | Create a note | 201 |
| GET | `/notes` | List all notes | 200 |
| GET | `/notes?search=keyword` | Search notes by title or content (case-insensitive) | 200 |
| GET | `/notes/:id` | Get one note | 200 |
| PUT | `/notes/:id` | Update a note | 200 |
| DELETE | `/notes/:id` | Delete a note | 204 |

## Error responses

| Code | Meaning |
|---|---|
| 400 | Missing required field (`title`) |
| 404 | Note not found |
| 500 | Unexpected server error |

## Examples

Create a note:

```bash
curl -X POST http://localhost:3000/notes \
  -H "Content-Type: application/json" \
  -d '{"title":"Study Node","content":"Read about async"}'
```

Search notes:

```bash
curl "http://localhost:3000/notes?search=node"
```

## Note shape

```json
{
  "id": 1,
  "title": "Study Node",
  "content": "Read about async",
  "createdAt": "2026-12-16T10:30:00.000Z"
}
```

Updated notes also get an `updatedAt` field.

## Tech stack

Node.js, Express, `fs/promises` for file storage

## Limitations

Storage is a single JSON file, so simultaneous writes can overwrite each other. The next version of this learning path replaces it with a real database.