
// Import React Router
import { Routes, Route, Link } from 'react-router-dom';

// Import page components
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

// Connect CSS styling
import './App.css';

function App() {
  return (
    <div>
      {/* Display navigation bar */}
      <nav className="navbar">
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/gallery">Gallery</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
      </nav>

      {/* Set routes for each page */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
}

export default App;
