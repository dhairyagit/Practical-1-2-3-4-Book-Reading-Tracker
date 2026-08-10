const express = require('express');
const cors = require('cors');
const logger = require('./middleware/logger');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS so the React app (running on localhost:5173 or other ports) can communicate with the backend
app.use(cors());

// Parse JSON bodies
app.use(express.json());

// Request logging middleware
app.use(logger);

// Pre-populated in-memory books array (with past creation dates older than 2 hours so they can be toggled immediately)
let books = [
  {
    id: 1,
    title: "The Alchemist",
    completed: true,
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
    review: "An inspiring fable about following your dreams and listening to our hearts."
  },
  {
    id: 2,
    title: "Atomic Habits",
    completed: false,
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
    review: null
  },
  {
    id: 3,
    title: "The Psychology of Money",
    completed: false,
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
    review: null
  }
];

// Helper to generate a new book ID
let nextId = 4;

// GET /books - Retrieve all books
app.get('/books', (req, res, next) => {
  try {
    res.status(200).json(books);
  } catch (error) {
    next(error);
  }
});

// POST /books - Add a new book
app.post('/books', (req, res, next) => {
  try {
    const { title } = req.body;

    // Validate title (missing, empty, or whitespace-only)
    if (!title || typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({ error: "Book title is required" });
    }

    const trimmedTitle = title.trim();

    // Prevent duplicate books (case-insensitive check)
    const isDuplicate = books.some(b => b.title.toLowerCase() === trimmedTitle.toLowerCase());
    if (isDuplicate) {
      return res.status(400).json({ error: "A book with this title already exists in your reading list." });
    }

    const newBook = {
      id: nextId++,
      title: trimmedTitle,
      completed: false,
      createdAt: new Date() // Current timestamp
    };

    books.push(newBook);
    res.status(201).json(newBook);
  } catch (error) {
    next(error);
  }
});

// PUT /books/:id - Update an existing book's title and/or completed status
app.put('/books/:id', (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const { title, completed } = req.body;

    const book = books.find(b => b.id === id);
    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }

    // Enforce delay requirement: cannot mark as completed within 2 hours (7200 seconds) of creation
    if (completed === true && !book.completed) {
      const msSinceCreation = Date.now() - new Date(book.createdAt).getTime();
      const twoHoursMs = 2 * 60 * 60 * 1000;
      
      if (msSinceCreation < twoHoursMs) {
        const msRemaining = twoHoursMs - msSinceCreation;
        const hoursRemaining = Math.floor(msRemaining / (1000 * 60 * 60));
        const minsRemaining = Math.ceil((msRemaining % (1000 * 60 * 60)) / (1000 * 60));
        
        const waitMessage = hoursRemaining > 0 
          ? `${hoursRemaining} hour(s) and ${minsRemaining} minute(s)` 
          : `${minsRemaining} minute(s)`;

        return res.status(400).json({
          error: `You cannot mark a book as completed within 2 hours of adding it. Please wait another ${waitMessage}.`
        });
      }
    }

    // Update title if provided and valid
    if (title !== undefined) {
      if (typeof title !== 'string' || title.trim() === '') {
        return res.status(400).json({ error: "Book title cannot be empty" });
      }
      const trimmedTitle = title.trim();
      
      // Prevent duplicates when renaming (excluding the current book itself)
      const isDuplicate = books.some(b => b.id !== id && b.title.toLowerCase() === trimmedTitle.toLowerCase());
      if (isDuplicate) {
        return res.status(400).json({ error: "A book with this title already exists in your reading list." });
      }
      
      book.title = trimmedTitle;
    }

    // Update completed status if provided
    if (completed !== undefined) {
      if (typeof completed !== 'boolean') {
        return res.status(400).json({ error: "Completed status must be a boolean value" });
      }
      book.completed = completed;
      
      // If toggled back to pending, clear the review
      if (!completed) {
        book.review = null;
      }
    }

    // Update review if provided
    if (req.body.review !== undefined) {
      book.review = req.body.review;
    }

    res.status(200).json(book);
  } catch (error) {
    next(error);
  }
});

// DELETE /books/:id - Delete a book
app.delete('/books/:id', (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const bookIndex = books.findIndex(b => b.id === id);

    if (bookIndex === -1) {
      return res.status(404).json({ error: "Book not found" });
    }

    const deletedBook = books.splice(bookIndex, 1)[0];
    res.status(200).json({ message: "Book deleted successfully", book: deletedBook });
  } catch (error) {
    next(error);
  }
});

// 404 Middleware for undefined routes
app.use((req, res, next) => {
  res.status(404).json({ error: "Route not found" });
});

// Global Error Handler Middleware (must be the last middleware)
app.use((err, req, res, next) => {
  console.error("Global Error Handler Catch-All:", err);
  res.status(500).json({ error: "Internal server error" });
});

// Start backend server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
