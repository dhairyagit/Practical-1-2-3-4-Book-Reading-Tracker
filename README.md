# Book Reading Tracker

**Student Name:** Mehta Dhairya  
**Roll No:** D25DCS155

## Project Title

Book Reading Tracker

## Abstract

Book Reading Tracker is a lightweight application to maintain a personal reading list and capture short reflections on completed books. It emphasizes a minimal UI and quick review entry to help users record what mattered to them while reading.

## Features Implemented

- Add book (title)
- Mark book as Completed / Pending (includes a 2-hour rule preventing immediate completion)
- Optional short review when marking a book as completed
- Delete book
- Reading dashboard with basic statistics and reviewed books

## API Endpoints

- `GET /books` — Retrieve the list of books
- `POST /books` — Create a new book (body: `{ "title": "Book Title" }`)
- `PUT /books/:id` — Update a book (e.g., `{ "completed": true, "review": "..." }`)
- `DELETE /books/:id` — Delete a book

## How to run — Backend

```bash
cd books-api-23IT045
npm install
npm run start
```

The backend runs on `http://localhost:5000` by default and uses an in-memory data store (data clears when the server restarts).

## How to run — Frontend

```bash
# from project root
npm install
npm run dev
# open the local URL shown by Vite (usually http://localhost:5173 or http://localhost:5174)
```

## Notes

- This project is intended as a local demo and learning exercise; it is not production-ready.
- If you want, I can add a brief CONTRIBUTING or LICENSE section.# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
