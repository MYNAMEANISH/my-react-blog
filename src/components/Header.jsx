import React from 'react';
// 1. Import Link
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header>
      <h2>Anish's Blog</h2>
      <nav>
        {/* 2. Replace a with Link and href with to */}
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
}

export default Header;