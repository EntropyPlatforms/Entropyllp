// The "Contact" block of the Entropy LLP landing page. Markup only: what it does on scroll, click and load is wired in
// ../behaviour, and its styles are in ../landing.css.
export function Contact() {
  return (
    <section className="contact" id="contact">
      <svg className="sec-mark" viewBox="-8 -8 192 120" aria-hidden="true">
        <use href="#e-mark" />
      </svg>
      <div className="wrap">
        <p className="el-eyebrow">Uncertainty, quantified</p>
        <h2 className="rv">
          Let's bring some
          <br />
          order to it.
        </h2>
        <div className="contact-actions">
          <a className="btn btn-primary" href="https://wa.me/918840307904">
            <svg
              className="lead"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M2.5 13.5l.9-2.9A5.5 5.5 0 1 1 5.6 12.7z" />
            </svg>
            Message us on WhatsApp
          </a>{" "}
          <a className="btn btn-glass" href="mailto:vertika.shukla@entropyllp.com">
            Email us
          </a>
        </div>
        <div className="contact-grid">
          <a href="mailto:vertika.shukla@entropyllp.com">
            <small>Email</small>
            <span className="v">vertika.shukla@entropyllp.com</span>
          </a>{" "}
          <a href="tel:+918840307904">
            <small>Phone</small>
            <span className="v">+91 88403 07904</span>
          </a>
          <div>
            <small>Office</small>
            <span className="v">Mumbai, India</span>
          </div>
        </div>
        <div style={{ height: "72px" }} />
        <footer>
          <span>
            © <span id="yr">{new Date().getFullYear()}</span> Entropy LLP
          </span>
          <nav>
            <a
              href="https://www.bharattruck.net/?utm_source=entropyllp.com&utm_medium=referral&utm_content=footer"
              target="_blank"
              rel="noopener"
            >
              bharattruck.net
              <svg
                className="ext"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="M5 11l6-6M6 5h5v5" />
              </svg>
              <span className="sr">(opens in a new tab)</span>
            </a>
            <a href="#bahi">Bahi</a>
            <a href="#contact">Contact</a>
          </nav>
        </footer>
      </div>
    </section>
  );
}
