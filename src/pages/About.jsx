export default function About() {
  return (
    <div className="about-container">
      <header className="page-header">
        <h1 className="page-title">About Book Reading Tracker</h1>
        <p className="page-subtitle">A lightweight app to manage your reading list and record short reviews.</p>
      </header>

      <section className="about-content">
        <div className="about-abstract">
          <h2>Abstract</h2>
          <p>
            Book Reading Tracker is a lightweight, personal tool for keeping a curated list of books and
            preserving brief reflections on your reading. It focuses on minimal, distraction-free tracking
            and short-form reviews so you can quickly record what mattered to you about a book. This project
            is intended as a local development demo and learning resource.
          </p>
        </div>
      </section>
    </div>
  );
}
