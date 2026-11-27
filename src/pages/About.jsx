import React, { useState } from 'react';
import { Sparkles, Heart, Flower2, ShieldCheck, Send, CheckCircle2 } from 'lucide-react';
import './About.css';

const About = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;
    setSubmitted(true);
    setFormData({ name: '', phone: '', message: '' });
  };

  return (
    <div className="about-page">
      {/* YUQORI HIKOYA BO'LIMI */}
      <section className="about-hero reveal-up">
        <div className="about-hero-content">
          <span className="about-pill">
            <Sparkles size={15} /> Biz haqimizda
          </span>
          <h1>
            FLORIAURA — <span>tabiat nafisligi</span> va san’at uyg‘unligi
          </h1>
          <p>
            Biz uchun gul shunchaki o‘simlik emas — u aytilmagan iliq so‘zlar,
            eng yorqin xotiralar va qalbga sokinlik bag‘ishlovchi tirik san’at
            asaridir. Har bir guldasta mayin pushti estetika va zamonaviy
            floristika qoidalari asosida yaratiladi.
          </p>

          <div className="about-badges">
            <div className="mini-badge">
              <Heart size={18} /> Mehr bilan yig‘ilgan
            </div>
            <div className="mini-badge">
              <ShieldCheck size={18} /> 7 kunlik yangilik kafolati
            </div>
          </div>
        </div>

        <div className="about-image-card">
          <img
            src="https://images.unsplash.com/photo-1507290439931-a861b5a38200?auto=format&fit=crop&w=900&q=85"
            alt="FLORIAURA studiyasi"
          />
        </div>
      </section>

      {/* QADRIYATLARIMIZ */}
      <section className="values-section reveal-up">
        <div className="value-card">
          <div className="value-num">01</div>
          <Flower2 size={28} className="value-icon" />
          <h3>Ekologik tozalik</h3>
          <p>
            Barcha gullarimiz tabiiy muhitda, zararli kimyoviy vositalarsiz
            parvarish qilingan maxsus issiqxonalardan keltiriladi.
          </p>
        </div>

        <div className="value-card">
          <div className="value-num">02</div>
          <Sparkles size={28} className="value-icon" />
          <h3>Noyob kolleksiya</h3>
          <p>
            Oddiy do‘konlarda uchramaydigan Sakura, David Austin atirgullari va
            ipakdek ranunkuluslarni bir joyga jamladik.
          </p>
        </div>

        <div className="value-card">
          <div className="value-num">03</div>
          <Heart size={28} className="value-icon" />
          <h3>Individual yondashuv</h3>
          <p>
            Har bir mijozning kayfiyati va tadbiriga mos ravishda ranglar
            uyg‘unligi hamda maxsus qadoq dizayni tanlanadi.
          </p>
        </div>
      </section>

      {/* FLORIST BILAN BOG'LANISH FORMASI */}
      <section className="contact-studio-box reveal-up">
        <div className="contact-info-side">
          <h2>Maxsus guldasta buyurtma qilmoqchimisiz?</h2>
          <p>
            Ma’lumotlaringizni qoldiring — bosh floristimiz siz bilan bog‘lanib,
            eng mos va nafis kompozitsiyani tanlashda yordam beradi.
          </p>
        </div>

        {submitted ? (
          <div className="success-message-box">
            <CheckCircle2 size={44} className="success-icon" />
            <h3>Xabaringiz qabul qilindi!</h3>
            <p>Tez orada floristimiz siz bilan bog‘lanadi.</p>
            <button
              type="button"
              className="btn-again"
              onClick={() => setSubmitted(false)}
            >
              Yana xabar yuborish
            </button>
          </div>
        ) : (
          <form className="studio-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Ismingiz"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <input
              type="tel"
              placeholder="Telefon raqamingiz (+998...)"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
            <textarea
              rows="3"
              placeholder="Qaysi gul yoki guldasta sizni qiziqtirmoqda?"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            ></textarea>
            <button type="submit" className="submit-rose-btn">
              <Send size={17} /> Ariza yuborish
            </button>
          </form>
        )}
      </section>
    </div>
  );
};

export default About;