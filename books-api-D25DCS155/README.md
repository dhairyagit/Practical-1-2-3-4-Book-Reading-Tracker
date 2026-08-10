# Book Reading Tracker Express REST API (books-api-23IT045)

A REST API backend using Node.js, Express, and an in-memory array data structure.

## API Endpoints

| Method | Endpoint     | Request Body                           | Status Codes   | Description                       |
| ------ | ------------ | -------------------------------------- | -------------- | --------------------------------- |
| GET    | `/books`     | None                                   | 200, 500       | Get all books                     |
| POST   | `/books`     | `{ "title": "Clean Code" }`            | 201, 400, 500  | Add a new book                    |
| PUT    | `/books/:id` | `{ "completed": true }` or title update | 200, 400, 404  | Update book title/status          |
| DELETE | `/books/:id` | None                                   | 200, 404, 500  | Delete a book                     |

## How to Run

1. Make sure dependencies are installed:
   ```bash
   npm install
   ```
2. Start the server (runs on `http://localhost:5000`):
   - Production: `npm start`
   - Development (with hot reloading): `npm run dev`
