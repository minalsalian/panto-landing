import "./Footer.css";


function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Column 1 — Logo + About */}
        <div className="footer-about">
          <h2>Panto</h2>
          <p>
            The advantage of hiring a workspace with us is that gives you 
            comfortable service and all-around facilities.
          </p>

          <p className="copyright">Copyright © 2021</p>
        </div>

        {/* Column 2 — Services */}
        <div className="footer-col">
          <h3>Services</h3>
          <ul>
            <li>Email Marketing</li>
            <li>Campaigns</li>
            <li>Branding</li>
          </ul>
        </div>

        {/* Column 3 — Furniture */}
        <div className="footer-col">
          <h3>Furniture</h3>
          <ul>
            <li>Beds</li>
            <li>Chair</li>
            <li>All</li>
          </ul>
        </div>

        {/* Column 4 — Social */}
        <div className="footer-col">
          <h3>Follow Us</h3>
          <ul>
            <li><i className="fa-solid fa-star"></i> Facebook</li>
            <li>Twitter</li>
            <li>Instagram</li>
          </ul>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <p>Terms & Conditions</p>
        <p>Privacy Policy</p>
      </div>

    </footer>
  );
}

export default Footer;
