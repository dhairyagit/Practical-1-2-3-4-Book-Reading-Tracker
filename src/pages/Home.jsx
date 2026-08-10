import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getBooks } from '../api/booksApi';

export default function Home() {
  const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0 });
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getBooks();
      const completed = data.filter(b => b.completed).length;
      setStats({ total: data.length, completed, pending: data.length - completed });
      // Only books that are completed AND have a review
      setReviews(data.filter(b => b.completed && b.review));
    } catch (err) {
      console.error('Error fetching home data:', err);
      setError(err.message || 'Unable to connect to backend');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <h1 className="hero-title">Track Your Reading Journey</h1>
        <p className="hero-subtitle">
          Organize your books, track your progress, and stay consistent with your reading goals.
        </p>
        <div className="hero-cta">
          <Link to="/books" className="btn btn-primary">
            View My Books ➜
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <h2 className="section-title">Reading Dashboard</h2>
        {loading ? (
          <div className="stats-loading">
            <div className="mini-spinner"></div>
            <span>Calculating statistics...</span>
          </div>
        ) : error ? (
          <div className="stats-error">
            <span>⚠️ {error}</span>
          </div>
        ) : (
          <div className="stats-grid">
            <div className="stat-card total">
              <span className="material-symbols-outlined stat-icon">library_books</span>
              <div className="stat-info">
                <span className="stat-value">{stats.total}</span>
                <span className="stat-label">Total Books</span>
              </div>
            </div>
            <div className="stat-card completed">
              <span className="material-symbols-outlined stat-icon">check_circle</span>
              <div className="stat-info">
                <span className="stat-value">{stats.completed}</span>
                <span className="stat-label">Completed</span>
              </div>
            </div>
            <div className="stat-card pending">
              <span className="material-symbols-outlined stat-icon">schedule</span>
              <div className="stat-info">
                <span className="stat-value">{stats.pending}</span>
                <span className="stat-label">Pending</span>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* My Reviews Section — only shows if there are reviewed books */}
      {!loading && !error && reviews.length > 0 && (
        <section className="reviews-section">
          <h2 className="section-title">My Reviews</h2>
          <div className="reviews-grid">
            {reviews.map(book => (
              <div key={book.id} className="review-card">
                <div className="review-card-header">
                  <span className="review-card-icon">📖</span>
                  <h3 className="review-card-title">{book.title}</h3>
                  <span className="review-card-badge">✓ Completed</span>
                </div>
                <blockquote className="review-card-body">
                  "{book.review}"
                </blockquote>
              </div>
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
