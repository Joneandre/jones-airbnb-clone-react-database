import React from 'react';
import { Link } from 'react-router-dom';
import { FaAirbnb, FaUserCircle, FaBars } from 'react-icons/fa';
import SearchBar from './SearchBar';
import './Header.css';

const Header = ({ onSearch }) => {
  return (
    <header className="header-container">
      <div className="logo-container">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <FaAirbnb size={35} color="#FF5A5F" className="me-2" />
          <span className="fw-bold fs-4 text-danger">airbnb</span>
        </Link>
      </div>
      <div className="search-bar-container">
        <SearchBar onSearch={onSearch} />
      </div>
      <div className="user-menu-container">
        <Link className="nav-link me-3" to="#">Become a Host</Link>
        <div className="user-menu">
          <FaBars className="user-menu-icon" />
          <FaUserCircle className="user-menu-icon" />
        </div>
      </div>
    </header>
  );
};

export default Header;