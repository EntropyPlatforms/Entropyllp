// The "Hero" block of the Entropy LLP landing page. Markup only: what it does on scroll, click and load is wired in
// ../behaviour, and its styles are in ../landing.css.
export function Hero() {
  return (
    <section className="hero">
      <svg className="hero-mark" viewBox="-8 -8 192 120" aria-hidden="true">
        <use href="#e-mark" />
      </svg>
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="el-eyebrow">Business intelligence & transformation</p>
          <h1>
            <span className="ln">Turn chaotic operations</span>{" "}
            <span className="ln">into predictable systems.</span>
          </h1>
          <p className="sub">
            We measure the uncertainty in your business universe, then reduce it. Operating systems
            for Indian freight and Indian SMEs.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#contact">
              Measure your entropy
            </a>{" "}
            <a className="btn btn-text" href="#products">
              Explore the platform{" "}
              <svg
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </div>
        <div className="hero-foot">
          <a href="#bharattruck">
            <span>
              <b>BharatTruck</b>Logistics operating system
            </span>
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>{" "}
          <a href="#bahi">
            <span>
              <b>Bahi</b>Business operating system for SMEs
            </span>
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
          <div>
            <span>
              <b>Entropy LLP</b>Mumbai, India
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
