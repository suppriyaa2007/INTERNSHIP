import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <Link className="navbar-link" to="/">
        Home
      </Link>
      <Link className="navbar-link" to="/about">
        About
      </Link>
      <Link className="navbar-link" to="/products">
        Products
      </Link>
      <Link className="navbar-link" to="/contact">
        Contact
      </Link>
      <Link className="navbar-link" to="/service">
        Service
      </Link>
    </nav>
  );
}

export default Navbar;