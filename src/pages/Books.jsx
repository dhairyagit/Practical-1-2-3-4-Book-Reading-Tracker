import { useState, useEffect } from 'react';
import { getBooks, createBook, updateBook, deleteBook } from '../api/booksApi';
import BookCard from '../components/BookCard';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import ReviewModal from '../components/ReviewModal';

export default function Books() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notification, setNotification] = useState(null);

  // Review modal state — holds the book being completed
  const [pendingComplete, setPendingComplete] = useState(null); // { id, title }

  const showToast = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3500);
  };

  const fetchBooks = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getBooks();
      setBooks(data);
    } catch (err) {
      console.error(err);
      setError('Unable to connect to the server. Please make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Handle Add Book
  const handleAddBook = async (e) => {
    e.preventDefault();
    if (!title || title.trim() === '') {
      showToast('⚠️ Book title cannot be empty!');
      return;
    }
    try {
      const newBook = await createBook(title.trim());
      setBooks([...books, newBook]);
      setTitle('');
      showToast('🎉 Book added successfully!');
    } catch (err) {
      console.error(err);
      showToast(`❌ Error: ${err.message}`);
    }
  };

  // Called when user clicks the toggle button
  const handleToggle = (id) => {
    const book = books.find(b => b.id === id);
    if (!book) return;

    if (!book.completed) {
      // Prevent marking as completed within 2 hours of creation (client-side check)
      const msSinceCreation = Date.now() - new Date(book.createdAt).getTime();
      const twoHoursMs = 2 * 60 * 60 * 1000;
      if (msSinceCreation < twoHoursMs) {
        const msRemaining = twoHoursMs - msSinceCreation;
        const hoursRemaining = Math.floor(msRemaining / (1000 * 60 * 60));
        const minsRemaining = Math.ceil((msRemaining % (1000 * 60 * 60)) / (1000 * 60));
        const waitMessage = hoursRemaining > 0
          ? `${hoursRemaining} hour(s) and ${minsRemaining} minute(s)`
          : `${minsRemaining} minute(s)`;

        showToast(`❌ You cannot mark a book as completed within 2 hours of adding it. Please wait another ${waitMessage}.`);
        return;
      }

      // Going pending → completed: open review modal first
      setPendingComplete({ id: book.id, title: book.title });
    } else {
      // Going completed → pending: no review needed, just update
      doToggle(id, false, null);
    }
  };

  // Performs the actual PUT call
  const doToggle = async (id, completed, review) => {
    try {
      const payload = { completed };
      if (review !== undefined) payload.review = review;

      const updated = await updateBook(id, payload);
      setBooks(prev => prev.map(b => b.id === id ? updated : b));
      showToast(completed ? '✓ Marked as completed!' : '○ Marked as pending.');
    } catch (err) {
      console.error(err);
      showToast(`❌ Error: ${err.message}`);
    }
  };

  // Review modal confirmed with or without a review
  const handleReviewSubmit = async (reviewText) => {
    if (!pendingComplete) return;
    const { id } = pendingComplete;
    setPendingComplete(null);
    await doToggle(id, true, reviewText || null);
    if (reviewText) showToast('📝 Review saved!');
  };

  // User chose to skip the review
  const handleReviewSkip = async () => {
    if (!pendingComplete) return;
    const { id } = pendingComplete;
    setPendingComplete(null);
    await doToggle(id, true, null);
  };

  // Handle Delete
  const handleDelete = async (id) => {
    try {
      await deleteBook(id);
      setBooks(books.filter(b => b.id !== id));
      showToast('🗑️ Book deleted successfully!');
    } catch (err) {
      console.error(err);
      showToast(`❌ Error deleting book: ${err.message}`);
    }
  };

  return (
    <div className="books-page-container">
      {/* Toast Notification */}
      {notification && (
        <div className="toast-notification" role="status" aria-live="polite">
          {notification}
        </div>
      )}

      {/* Review Modal — shown only when completing a pending book */}
      {pendingComplete && (
        <ReviewModal
          bookTitle={pendingComplete.title}
          onSubmit={handleReviewSubmit}
          onSkip={handleReviewSkip}
        />
      )}

      <header className="page-header">
        <h1 className="page-title">My Reading Tracker</h1>
        <p className="page-subtitle">Add new books and manage your reading checklist.</p>
      </header>

      {/* Add Book Form */}
      <section className="add-book-section">
        <form onSubmit={handleAddBook} className="add-book-form">
          <label htmlFor="book-title-input" className="sr-only">Enter book title</label>
          <input
            id="book-title-input"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter book title (e.g., Clean Code)"
            className="input-title"
            aria-required="true"
          />
          <button type="submit" className="btn btn-primary btn-add">
            Add Book
          </button>
        </form>
      </section>

      {/* Book List */}
      <section className="books-list-section">
        {loading ? (
          <Loading />
        ) : error ? (
          <ErrorMessage message={error} onRetry={fetchBooks} />
        ) : books.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📚✨</div>
            <h3>Your reading list is empty.</h3>
            <p>Add your first book above and start tracking your reading journey.</p>
          </div>
        ) : (
          <div className="books-grid">
            {books.map((book) => (
              <BookCard
                key={book.id}
                title={book.title}
                completed={book.completed}
                review={book.review}
                onToggle={() => handleToggle(book.id)}
                onDelete={() => handleDelete(book.id)}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
