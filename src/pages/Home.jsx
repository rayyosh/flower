import React from 'react';
import { Link } from 'react-router-dom';
import FlowerCard from '../components/FlowerCard';
import { Sparkles, ArrowRight, HeartHandshake, Truck, Award } from 'lucide-react';
import './Home.css';

const Home = ({ flowers, onSelectFlower, favorites, onToggleFavorite }) => {
  return (
    <div className="home-page">
      {/* HERO BO'LIMI */}
      <section className="hero-section">
        <div className="hero-text-box reveal-up">
          <span className="hero-pill">
            <Sparkles size={15} /> Nafis gullar va iliq tuyg‘ular makoni
          </span>
          <h1 className="hero-title">
            Har bir yaproqda <span>nozik sehr</span> va bahor nafasi
          </h1>
          <p className="hero-subtitle">
            FLORIAURA — sizning eng samimiy his-tuyg‘ularingizni mayin pushti
            ohanglar va noyob gullar orqali ifodalovchi zamonaviy guldasta
            studiyasi. Gul rasmi ustiga bosing va uning siri bilan tanishing.
          </p>

          <div className="hero-buttons">
            <Link to="/flowers" className="btn-primary-rose">
              Kolleksiyani ko‘rish <ArrowRight size={18} />
            </Link>
            <Link to="/about" className="btn-glass-rose">
              Bizning hikoya
            </Link>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <strong>120+</strong>
              <span>Noyob navlar</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <strong>100%</strong>
              <span>Yangi uzilgan</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <strong>24/7</strong>
              <span>Tezkor yetkazish</span>
            </div>
          </div>
        </div>

        <div className="hero-visual-box reveal-up" style={{ animationDelay: '0.2s' }}>
          <div className="hero-image-frame">
            <img
              src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=900&q=85"
              alt="FLORIAURA nafis pushti guldasta"
            />
            <div className="floating-glass-card top-card">
              <span className="dot-pink"></span>
              <div>
                <strong>Sakura & Peony</strong>
                <small>Yangi mavsum kolleksiyasi</small>
              </div>
            </div>

            <div className="floating-glass-card bottom-card">
              <Sparkles size={18} className="spark-icon" />
              <span>Rasm ustiga bosib ma’lumot oling</span>
            </div>
          </div>
        </div>
      </section>

      {/* AFZALLIKLAR BO'LIMI */}
      <section className="features-strip reveal-up">
        <div className="feature-box">
          <div className="feature-icon">
            <Award size={22} />
          </div>
          <div>
            <h3>Eksklyuziv navlar</h3>
            <p>Yaponiya, Fransiya va Gollandiyadan keltirilgan eng sara gullar.</p>
          </div>
        </div>

        <div className="feature-box">
          <div className="feature-icon">
            <HeartHandshake size={22} />
          </div>
          <div>
            <h3>Individual dizayn</h3>
            <p>Har bir guldasta floristlarimiz tomonidan mehr bilan yaratiladi.</p>
          </div>
        </div>

        <div className="feature-box">
          <div className="feature-icon">
            <Truck size={22} />
          </div>
          <div>
            <h3>Ehtiyotkor yetkazish</h3>
            <p>Gullar maxsus namlik saqlovchi qutilarda manzilingizga yetib boradi.</p>
          </div>
        </div>
      </section>

      {/* SARA GULLAR BO'LIMI */}
      <section className="featured-section">
        <div className="section-heading">
          <div>
            <span className="sub-label">Tanlanganlar</span>
            <h2>Eng mashhur pushti gullar</h2>
          </div>
          <Link to="/flowers" className="see-all-link">
            Barchasini ko‘rish <ArrowRight size={17} />
          </Link>
        </div>

        <div className="flowers-grid">
          {flowers.map((flower, idx) => (
            <FlowerCard
              key={flower.id}
              flower={flower}
              index={idx}
              onSelect={onSelectFlower}
              isFavorite={favorites.includes(flower.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;