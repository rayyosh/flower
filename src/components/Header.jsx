import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Flower2, Heart, Menu, X } from 'lucide-react';

const Header = ({ favCount = 0 }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`floria-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <Link to="/" className="brand-logo" onClick={() => setMenuOpen(false)}>
          <span className="logo-icon-wrap">
            <Flower2 size={24} />
          </span>
          <span className="brand-font brand-title">FLORIAURA</span>
        </Link>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            Bosh sahifa
          </NavLink>
          <NavLink
            to="/flowers"
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            Gullar kolleksiyasi
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            Biz haqimizda
          </NavLink>
        </nav>

        <div className="header-actions">
          <Link to="/flowers" className="fav-badge-btn" title="Sevimli gullar">
            <Heart size={19} fill={favCount > 0 ? '#d95d78' : 'none'} />
            <span className="fav-counter">{favCount}</span>
          </Link>

          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menyu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;