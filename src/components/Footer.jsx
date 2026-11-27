import React from 'react';
import { Link } from 'react-router-dom';
import { Flower2, Send, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="floria-footer">
      <div className="footer-container">
        <div className="footer-brand">
          <div className="footer-logo">
            <Flower2 size={24} className="footer-logo-icon" />
            <span className="brand-font">FLORIAURA</span>
          </div>
          <p className="footer-desc">
            Har bir yaproqda nafislik va iliq tuyg‘ular mujassam. Eng sara va
            noyob gullar olamiga xush kelibsiz.
          </p>
        </div>

        <div className="footer-links">
          <h4>Sahifalar</h4>
          <Link to="/">Bosh sahifa</Link>
          <Link to="/flowers">Gullar kolleksiyasi</Link>
          <Link to="/about">Biz haqimizda</Link>
        </div>

        <div className="footer-contact">
          <h4>Aloqa</h4>
          <p>
            <MapPin size={16} /> Toshkent sh., Amir Temur shoh ko‘chasi
          </p>
          <p>
            <Phone size={16} /> +998 (90) 123-45-67
          </p>
          <div className="footer-socials">
            <a href="#telegram" aria-label="Telegram">
              <Send size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 FLORIAURA — Barcha huquqlar himoyalangan.</p>
      </div>
    </footer>
  );
};

export default Footer;