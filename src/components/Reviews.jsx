import "./Reviews.css";

function Reviews() {
  const reviews = [
    {
      bg: "/img/r1.png",
       },
    {
      bg: "/img/r2.png"
      },
    {
      bg: "/img/r3.png"
     
    },
  ];

  return (
    <section className="reviews">
      <p className="tag center">TESTIMONIALS</p>
      <h2 className="reviews-title">Our Client Reviews</h2>

      <div className="reviews-wrapper">

        {/* Left arrow */}
        <button className="nav-btn left">←</button>

        <div className="reviews-grid">
          {reviews.map((item, i) => (
            <div className="review-card" key={i}>

              <div
                className="review-bg"
                style={{ backgroundImage: `url(${item.bg})` }}
              ></div>

            
            </div>
          ))}
        </div>

        {/* Right arrow */}
        <button className="nav-btn right">→</button>
      </div>
    </section>
  );
}

export default Reviews;
