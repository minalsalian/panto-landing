import "./Hero.css";
import ColorPicker from "./ColorPicker";

function Hero() {
  return (
    <header className="hero">
      <div className="hero-overlay" />
  <ColorPicker />
      <div className="hero-container">
        <h1 className="hero-title">
          Make Your Interior More
          <br />
          Minimalistic & Modern
        </h1>

        <p className="hero-sub">
          Turn your room with panto into a lot more minimalist
          <br />
          and modern with ease and speed
        </p>

        <div className="search-pill" role="search">
          <input
            aria-label="Search furniture"
            placeholder="Search furniture"
          />
          <button aria-label="Search">🔍</button>
        </div>
      </div>
    </header>
  );
}

export default Hero;
