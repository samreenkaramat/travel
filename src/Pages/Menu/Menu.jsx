import React, { useState } from 'react';
import './Menu.css';
import { Link } from 'react-router-dom';

const Menu = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <div>
      {!menuOpen && (
        <button className="hamburger" onClick={toggleMenu}>
          &#9776;
        </button>
      )}

      {menuOpen && (
        <div className="full-screen-menu">
          <button className="close-btn" onClick={toggleMenu}>
            &times;
          </button>
          <nav>
            <Link to="/" onClick={toggleMenu}>Home</Link>
            <Link to="/Hotels" onClick={toggleMenu}>Hotels</Link>
            <Link to="/Aboutus" onClick={toggleMenu}>About Us</Link>
            <Link to="/Gallery" onClick={toggleMenu}>Gallery</Link>
            <Link to="/News" onClick={toggleMenu}>News</Link>
            <Link to="/Contact" onClick={toggleMenu}>Contact</Link>
          </nav>
        </div>
      )}
    </div>
  );
};

export default Menu;
