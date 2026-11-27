import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Flowers from './pages/Flowers';
import About from './pages/About';
import { X, Droplets, Sun, Sparkles, Heart } from 'lucide-react';
import './App.css';

// Gullar ma'lumotlar bazasi (rasm ustiga bosilganda batafsil chiqadi)
export const FLOWERS_DATA = [
  {
    id: 1,
    name: "Sakura Blossom (Yapon olchasi)",
    category: "Ekzotik & Nafis",
    price: "320 000 so'm",
    image: "https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Bahor nafasi va yangilanish ramzi bo'lgan mayin pushti yaproqlar.",
    fullInfo: "Sakura gullari Yaponiya madaniyatida hayotning go'zalligi va o'tkinchiligini anglatadi. Uning mayin pushti ranglari xonaga o'zgacha sokinlik, romantika va bahoriy kayfiyat bag'ishlaydi.",
    care: "Haftada 2 marta salqin suv purkang, to'g'ridan-to'g'ri quyosh nuridan saqlang.",
    light: "Yorug', lekin tarqoq nur",
    origin: "Yaponiya, Kioto"
  },
  {
    id: 2,
    name: "Peony Sarah Bernhardt",
    category: "Qirollik guli",
    price: "450 000 so'm",
    image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Katta, qat-qat pushti yaproqli va yoqimli xushbo'y hidli pion guli.",
    fullInfo: "Sarah Bernhardt navli pionlar o'zining hashamatli ko'rinishi va shirin, mayin ifori bilan mashhur. To'ylar va eng unutilmas sovg'alar uchun birinchi raqamli tanlov hisoblanadi.",
    care: "Vazadagi suvni har kuni almashtiring va poyasini qiya qilib kesib turing.",
    light: "O'rtacha yorug'lik",
    origin: "Fransiya"
  },
  {
    id: 3,
    name: "David Austin Juliet Rose",
    category: "Premium Atirgul",
    price: "520 000 so'm",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Noyob shaftoli-pushti tusdagi ingliz klassik atirguli.",
    fullInfo: "Dunyodagi eng nafis atirgullardan biri. Uning markaziy yaproqlari yurak shaklida ochiladi va vanil hamda choy atirgulining uyg'un hidini taratadi.",
    care: "Salqin xonada saqlang, barglariga suv tegmasligiga e'tibor bering.",
    light: "Yorug' joy",
    origin: "Buyuk Britaniya"
  },
  {
    id: 4,
    name: "Pink Phalaenopsis Orchid",
    category: "Xona guli",
    price: "380 000 so'm",
    image: "https://images.unsplash.com/photo-1566928406875-7a63e5210a3b?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Kapalak qanotlarini eslatuvchi uzoq yashovchi nafis orxideya.",
    fullInfo: "Orxideya — nafislik va hashamat timsoli. To'g'ri parvarish qilinsa, yiliga bir necha oy davomida gullab, interyeringizga zamonaviy ko'rk berib turadi.",
    care: "10 kunda 1 marta ildizini iliq suvga 15 daqiqa botirib sug'oring.",
    light: "Yumshoq quyosh nuri",
    origin: "Janubi-Sharqiy Osiyo"
  },
  {
    id: 5,
    name: "Ranunculus Butterfly Pink",
    category: "Noyob kolleksiya",
    price: "290 000 so'm",
    image: "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Ipakdek yupqa yaproqli, yengil va havodor ranunkuluslar.",
    fullInfo: "Ranunkulus gullari quyosh nurida ipakdek tovlanadi. Ular minimalistik va zamonaviy buketlarda juda chiroyli ko'rinadi.",
    care: "Vazaga ozroq suv quying, chunki poyalari juda nozik.",
    light: "Salqin va yorug' xona",
    origin: "Italiya"
  },
  {
    id: 6,
    name: "Hydrangea Soft Blush",
    category: "Hajmli buket",
    price: "410 000 so'm",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Bulutdek mayin va ulkan pushti gortenziya to'pguli.",
    fullInfo: "Gortenziya samimiylik va minnatdorchilik ramzi. Bitta shoxining o'zi ham butun xonani bayramona kayfiyatga to'ldira oladi.",
    care: "Suvni juda yaxshi ko'radi, gul boshiga ham suv purkab turish mumkin.",
    light: "Yarim soya",
    origin: "Gollandiya"
  }
];

function App() {
  const [selectedFlower, setSelectedFlower] = useState(null);
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <Router>
      <div className="app-wrapper">
        {/* Orqa fondagi suzuvchi nejno-rozoviy sharlar (Motion effekti) */}
        <div className="bg-orb orb-1"></div>
        <div className="bg-orb orb-2"></div>
        <div className="bg-orb orb-3"></div>

        <Header favCount={favorites.length} />

        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  flowers={FLOWERS_DATA.slice(0, 3)}
                  onSelectFlower={setSelectedFlower}
                  favorites={favorites}
                  onToggleFavorite={toggleFavorite}
                />
              }
            />
            <Route
              path="/flowers"
              element={
                <Flowers
                  flowers={FLOWERS_DATA}
                  onSelectFlower={setSelectedFlower}
                  favorites={favorites}
                  onToggleFavorite={toggleFavorite}
                />
              }
            />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>

        <Footer />

        {/* Gul rasmi ustiga bosilganda ochiladigan batafsil ma'lumot oynasi (Modal) */}
        {selectedFlower && (
          <div className="modal-backdrop" onClick={() => setSelectedFlower(null)}>
            <div
              className="flower-modal animate-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="modal-close-btn"
                onClick={() => setSelectedFlower(null)}
                aria-label="Yopish"
              >
                <X size={22} />
              </button>

              <div className="modal-grid">
                <div className="modal-img-box">
                  <img src={selectedFlower.image} alt={selectedFlower.name} />
                  <span className="modal-badge">{selectedFlower.category}</span>
                </div>

                <div className="modal-details">
                  <div className="modal-header-row">
                    <h2>{selectedFlower.name}</h2>
                    <button
                      className={`fav-circle-btn ${
                        favorites.includes(selectedFlower.id) ? 'active' : ''
                      }`}
                      onClick={() => toggleFavorite(selectedFlower.id)}
                    >
                      <Heart
                        size={20}
                        fill={favorites.includes(selectedFlower.id) ? '#e11d48' : 'none'}
                      />
                    </button>
                  </div>

                  <p className="modal-price">{selectedFlower.price}</p>
                  <p className="modal-description">{selectedFlower.fullInfo}</p>

                  <div className="modal-info-cards">
                    <div className="info-mini-card">
                      <Droplets size={18} className="info-icon" />
                      <div>
                        <strong>Parvarish:</strong>
                        <span>{selectedFlower.care}</span>
                      </div>
                    </div>

                    <div className="info-mini-card">
                      <Sun size={18} className="info-icon" />
                      <div>
                        <strong>Yorug'lik:</strong>
                        <span>{selectedFlower.light}</span>
                      </div>
                    </div>

                    <div className="info-mini-card">
                      <Sparkles size={18} className="info-icon" />
                      <div>
                        <strong>Kelib chiqishi:</strong>
                        <span>{selectedFlower.origin}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Router>
  );
}

export default App;