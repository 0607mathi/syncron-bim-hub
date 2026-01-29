import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <header className="navbar">
      <div className="logo">
        <Link to="/">Syncron BIM Hub</Link>
      </div>
      <nav>
        {isHomePage ? (
          <>
            <a href="#services">Our Services</a>
            <a href="#career">Career</a>
            <a href="#contact">Contact Us</a>
          </>
        ) : (
          <Link to="/" className="back-btn">← Back to Home</Link>
        )}
      </nav>
    </header>
  );
};

export default Navbar;