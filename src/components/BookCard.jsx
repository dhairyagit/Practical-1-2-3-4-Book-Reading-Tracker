export default function BookCard({ title, completed, review, onToggle, onDelete }) {
  return (
    <div className={`book-card ${completed ? 'completed-card' : 'pending-card'}`}>
      <div className="book-card-header">
        <span className="book-card-icon">📖</span>
        <h3 className="book-title">{title}</h3>
      </div>

      <div className="book-card-status">
        <span className={`status-badge ${completed ? 'completed' : 'pending'}`}>
          {completed ? '✓ Completed' : '○ Pending'}
        </span>
      </div>

      {/* Show review snippet only for completed books that have a review */}
      {completed && review && (
        <div className="book-review-snippet">
          <span className="review-label">My Review</span>
          <p className="review-text">"{review}"</p>
        </div>
      )}

      <div className="book-card-actions">
        <button
          onClick={onToggle}
          className={`btn-action btn-toggle ${completed ? 'btn-mark-pending' : 'btn-mark-complete'}`}
          aria-label={completed ? `Mark ${title} as pending` : `Mark ${title} as completed`}
        >
          {completed ? 'Mark Pending' : 'Mark Completed'}
        </button>
        <button
          onClick={onDelete}
          className="btn-action btn-delete"
          aria-label={`Delete book ${title}`}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
