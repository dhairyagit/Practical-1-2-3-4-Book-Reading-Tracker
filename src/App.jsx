import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import NavBar from './components/NavBar';
import Home from './pages/Home';
import Books from './pages/Books';
import About from './pages/About';

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <NavBar />
        <main className="main-content-wrapper">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/books" element={<Books />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>

        <footer className="app-footer">
          <div className="footer-inner">
            {/* Left — abstract */}
            <div className="footer-brand">
              <span className="footer-logo">BookTracker</span>
              <p className="footer-desc">
                A personal reading companion to organize your books, track your progress,
                and capture your thoughts with reviews.
              </p>
              <p className="footer-copy">© {new Date().getFullYear()} BookTracker</p>
            </div>

            {/* Right — quick links */}
            <div className="footer-links">
              <p className="footer-links-heading">Quick Links</p>
              <nav aria-label="Footer navigation">
                <Link to="/" className="footer-link">
                  <span className="material-symbols-outlined">home</span> Home
                </Link>
                <Link to="/books" className="footer-link">
                  <span className="material-symbols-outlined">menu_book</span> Books
                </Link>
                <Link to="/about" className="footer-link">
                  <span className="material-symbols-outlined">info</span> About
                </Link>
              </nav>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
