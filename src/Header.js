import React from 'react';
import { Link } from 'react-router-dom';
import SearchBar from './SearchBar';
import './Header.css';

function Header() {
  const handleSearch = (query) => {
    console.log('Search query:', query);
    // Add routing or filtering logic here
  };

  return (
    <header className="navbar">
      <div className="logo">
        <span className="icon">🚭</span>
        <div>
          <h1>No Smoking</h1>
          <p>Live Healthy, Stay Strong</p>
        </div>
      </div>

      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/healthtips">Health Tips</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>

      <SearchBar onSearch={handleSearch} />

    

      <div className="join-btn-container">
        <Link to="/join" className="join-btn">Join Campaign</Link>
        

      </div>
    </header>
  );
}

export default Header;
