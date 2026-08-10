const BASE_URL = 'http://localhost:5000/books';

/**
 * Fetch all books from the database.
 */
export async function getBooks() {
  const response = await fetch(BASE_URL);
  if (!response.ok) {
    throw new Error('Failed to fetch books');
  }
  return response.json();
}

/**
 * Create a new book.
 * @param {string} title 
 */
export async function createBook(title) {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ title }),
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to create book');
  }
  return response.json();
}

/**
 * Update an existing book's status, title, or review.
 * @param {number} id
 * @param {object} bookData - e.g. { completed, review }
 */
export async function updateBook(id, bookData) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(bookData),
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to update book');
  }
  return response.json();
}

/**
 * Delete a book.
 * @param {number} id 
 */
export async function deleteBook(id) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to delete book');
  }
  return response.json();
}
