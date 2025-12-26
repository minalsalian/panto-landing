import "./Materials.css";

function Materials() {
  return (
    <section className="materials">
      <div className="materials-container">

        {/* LEFT — TEXT  */}
        <div className="materials-text">
          <p className="tag">MATERIALS</p>
          <h2>Very Serious Materials For Making Furniture</h2>
          <p className="desc">
            Because panto was very serious about designing furniture for our 
            environment, using a very expensive and famous capital but at a 
            relatively low price
          </p>

          <a className="more" href="#">
            More Info →
          </a>
        </div>

       <div className="materials-images">
  <img src="/img/m1.jpg" alt="" className="big" />
  <img src="/img/m2.jpg" alt="" className="small" />
  <img src="/img/m3.jpg" alt="" className="small" />
</div>

      </div>
    </section>
  );
}

export default Materials;
