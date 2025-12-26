import { useState, useRef } from "react";
import "./Products.css";

const categories = ['Chair', 'Beds', 'Sofa', 'Lamp'];
const sampleProducts = [
  { id: 1, title: 'Sakarias Armchair', category: 'Chair', price: '$392', img: 'https://images.unsplash.com/photo-1549187774-b4e9d3d7d3d8?auto=format&fit=crop&w=800&q=80' },
  { id: 2, title: 'Baltsar Chair', category: 'Chair', price: '$299', img: 'https://images.unsplash.com/photo-1582582494708-3a1f0f0b7f6b?auto=format&fit=crop&w=800&q=80' },
  { id: 3, title: 'Anjay Chair', category: 'Chair', price: '$519', img: 'https://images.unsplash.com/photo-1598300053969-1d1d8e9b02b9?auto=format&fit=crop&w=800&q=80' },
  { id: 4, title: 'Nyantuy Chair', category: 'Chair', price: '$921', img: 'https://images.unsplash.com/photo-1533670809633-3d0e7f2f9b87?auto=format&fit=crop&w=800&q=80' },
  { id: 5, title: 'Cozy Sofa', category: 'Sofa', price: '$899', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80' },
  { id: 6, title: 'Wooden Bed', category: 'Beds', price: '$1299', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80' },
  { id: 7, title: 'Minimal Lamp', category: 'Lamp', price: '$69', img: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=800&q=80' }
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('Chair');
  const rowRef = useRef(null);

  const scroll = (direction = 1) => {
    if (!rowRef.current) return;
    rowRef.current.scrollBy({ left: direction * 320, behavior: 'smooth' });
  };

  const filtered = sampleProducts.filter(p => p.category === activeCategory);

  return (
    <section className="products">
      <div className="container">
        <h3 className="products-title">Best Selling Product</h3>

        <div className="filters">
          <div className="pills" role="tablist" aria-label="Product categories">
            {categories.map(c => (
              <button
                key={c}
                className={`pill ${c === activeCategory ? 'active' : ''}`}
                onClick={() => setActiveCategory(c)}
                aria-pressed={c === activeCategory}
              >{c}</button>
            ))}
          </div>
        </div>

        <div className="carousel-wrap">
          <button className="nav left" aria-label="Previous" onClick={() => scroll(-1)}>◀</button>

          <div className="products-grid">
          <img src="/img/product-card-1.png" alt="Product card" />
         
        </div>

          <button className="nav right" aria-label="Next" onClick={() => scroll(1)}>▶</button>
        </div>

        <div className="view-all"><a href="#">View All →</a></div>
      </div>
    </section>
  );
}
