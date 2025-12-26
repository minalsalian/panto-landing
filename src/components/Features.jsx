import "./Features.css";

export default function Features(){
  return (
    <section className="features">
      <div className="container features-grid">
        <div className="feature-visual">
          <div className="visual-card" aria-hidden></div>
          <img className="feature-image" src="/img/whyus.png" alt="living room showcase" />
        </div>

        <div className="feature-content">
          <small className="kicker">EXPERIENCES</small>
          <h3>We Provide You The<br/>Best Experience</h3>
          <p className="lead">You don't have to worry about the result because all of these interiors are made by people who are professionals in their fields with an elegant and luxurious style and with premium quality materials.</p>
          <a className="more-info" href="#">More Info →</a>
        </div>
      </div>

      
    </section>
  );
}
