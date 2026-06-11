import React from 'react';
import { NavLink, Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        BookVerse
      </Link>
      <div className="navbar-nav">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          Home
        </NavLink>
        <NavLink
          to="/add"
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          Add Book
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
