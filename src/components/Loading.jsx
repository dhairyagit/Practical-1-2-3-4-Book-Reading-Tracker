import React from 'react';

export default function Loading() {
  return (
    <div className="loading-container">
      <div className="spinner" role="status" aria-label="loading"></div>
      <p className="loading-text">Loading books...</p>
    </div>
  );
}
