import React, { useState } from 'react';
import FlowerCard from '../components/FlowerCard';
import { Search, Sparkles, Heart } from 'lucide-react';
import './Flower.css';

const Flowers = ({ flowers, onSelectFlower, favorites, onToggleFavorite }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Barchasi');

  const categories = ['Barchasi', 'Sevimlilar', ...new Set(flowers.map((f) => f.category))];

  const filteredFlowers = flowers.filter((flower) => {
    const matchesSearch =
      flower.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      flower.shortDesc.toLowerCase().includes(searchTerm.toLowerCase());

    if (selectedCategory === 'Barchasi') return matchesSearch;
    if (selectedCategory === 'Sevimlilar') {
      return matchesSearch && favorites.includes(flower.id);
    }
    return matchesSearch && flower.category === selectedCategory;
  });

  return (
    <div className="flowers-page">
      <div className="flowers-hero-banner reveal-up">
        <span className="catalog-badge">
          <Sparkles size={15} /> FLORIAURA Kolleksiyasi
        </span>
        <h1>Nafis gullar galereyasi</h1>
        <p>
          O‘zingizga yoqqan gul rasmi ustiga bosing — uning tarixi, parvarish
          sirlari va o‘ziga xos xususiyatlari bilan tanishing.
        </p>

        {/* Qidiruv va Filtr paneli */}
        <div className="filter-controls">
          <div className="search-input-wrap">
            <Search size={19} className="search-icon" />
            <input
              type="text"
              placeholder="Gul nomini yozing (masalan: Sakura, Peony)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="category-pills">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`cat-pill ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat === 'Sevimlilar' && <Heart size={14} />}
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Gullar ro'yxati */}
      {filteredFlowers.length > 0 ? (
        <div className="catalog-grid">
          {filteredFlowers.map((flower, idx) => (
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
      ) : (
        <div className="empty-state reveal-up">
          <h3>Hech qanday gul topilmadi</h3>
          <p>Boshqa nom yozib ko‘ring yoki barcha kategoriyalarni tanlang.</p>
          <button
            type="button"
            className="reset-filter-btn"
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('Barchasi');
            }}
          >
            Barcha gullarni ko‘rsatish
          </button>
        </div>
      )}
    </div>
  );
};

export default Flowers;