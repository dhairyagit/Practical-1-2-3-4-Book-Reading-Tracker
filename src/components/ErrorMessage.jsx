import React from 'react';

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-container" role="alert">
      <div className="error-icon">⚠️</div>
      <p className="error-text">
        {message || 'Unable to connect to the server. Please make sure the backend is running.'}
      </p>
      {onRetry && (
        <button className="btn-retry" onClick={onRetry}>
          🔄 Retry Connection
        </button>
      )}
    </div>
  );
}
