import React from 'react';
import { Heart, Sparkles, Eye } from 'lucide-react';

const FlowerCard = ({ flower, onSelect, isFavorite, onToggleFavorite, index = 0 }) => {
  return (
    <article
      className="flower-card reveal-up"
      style={{ animationDelay: `${index * 0.12}s` }}
    >
      <div className="card-image-wrapper" onClick={() => onSelect(flower)}>
        <img
          src={flower.image}
          alt={flower.name}
          className="card-flower-img"
          loading="lazy"
        />
        <div className="card-img-overlay">
          <span className="view-info-pill">
            <Eye size={16} /> Batafsil ko‘rish
          </span>
        </div>
        <span className="card-category-tag">{flower.category}</span>
      </div>

      <button
        type="button"
        className={`card-fav-btn ${isFavorite ? 'active' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite(flower.id);
        }}
        aria-label="Sevimlilarga qo'shish"
      >
        <Heart size={18} fill={isFavorite ? '#d95d78' : 'none'} />
      </button>

      <div className="card-body" onClick={() => onSelect(flower)}>
        <h3 className="card-title">{flower.name}</h3>
        <p className="card-short-desc">{flower.shortDesc}</p>

        <div className="card-footer-row">
          <span className="card-price">{flower.price}</span>
          <span className="card-more-link">
            <Sparkles size={14} /> Ma’lumot
          </span>
        </div>
      </div>
    </article>
  );
};

export default FlowerCard;