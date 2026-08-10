import { useState } from 'react';

export default function ReviewModal({ bookTitle, onSubmit, onSkip }) {
  const [step, setStep] = useState('ask'); // 'ask' | 'write'
  const [reviewText, setReviewText] = useState('');

  const handleYes = () => setStep('write');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(reviewText.trim() || null);
  };

  const handleSkip = () => onSkip();

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-box">
        {step === 'ask' ? (
          <>
            <div className="modal-icon">✍️</div>
            <h2 id="modal-title" className="modal-title">
              You finished <span className="modal-book-title">"{bookTitle}"</span>!
            </h2>
            <p className="modal-subtitle">Would you like to write a short review?</p>
            <div className="modal-actions">
              <button className="btn-modal btn-modal-yes" onClick={handleYes}>
                Yes, write a review
              </button>
              <button className="btn-modal btn-modal-no" onClick={handleSkip}>
                No, skip
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="modal-icon">📝</div>
            <h2 id="modal-title" className="modal-title">Write your review</h2>
            <p className="modal-subtitle">Share your thoughts on <span className="modal-book-title">"{bookTitle}"</span></p>
            <form onSubmit={handleSubmit} className="review-form">
              <label htmlFor="review-textarea" className="sr-only">Your review</label>
              <textarea
                id="review-textarea"
                className="review-textarea"
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="What did you think? What did you learn? Would you recommend it?"
                rows={5}
                autoFocus
              />
              <div className="modal-actions">
                <button type="submit" className="btn-modal btn-modal-yes">
                  Save Review
                </button>
                <button type="button" className="btn-modal btn-modal-no" onClick={handleSkip}>
                  Skip
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
