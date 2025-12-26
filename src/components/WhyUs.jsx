import "./WhyUs.css";

export default function WhyUs() {
  return (
    <section className="whyus">
      <div className="container whyus-grid">

        <div className="whyus-heading">
          <h2>
            Why<br />Choosing Us
          </h2>
          <p className="lead">
            We provide outstanding furniture solutions with premium
            materials, affordable prices, and a focus on customer satisfaction.
          </p>
        </div>

        <div className="whyus-items">

          <div className="whyus-item">
            <h4>Luxury facilities</h4>
            <p>
              The advantage of hiring a workspace with us is that gives you
              comfortable service and all-around facilities.
            </p>
            <a className="more-info" href="#">More Info</a>
          </div>

          <div className="whyus-item">
            <h4>Affordable Price</h4>
            <p>
              You can get a workspace of the highest quality at an affordable
              price and still enjoy the facilities that are only here.
            </p>
            <a className="more-info" href="#">More Info</a>
          </div>

          <div className="whyus-item">
            <h4>Many Choices</h4>
            <p>
              We provide many unique workspace choices so that you can choose
              the workspace to your liking.
            </p>
            <a className="more-info" href="#">More Info</a>
          </div>

        </div>

      </div>
    </section>
  );
}
