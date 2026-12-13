// The "Header" block of the Entropy LLP landing page. Markup only: what it does on scroll, click and load is wired in
// ../behaviour, and its styles are in ../landing.css.
export function Header() {
  return (
    <header className="nav" id="nav">
      <div className="wrap">
        <a className="wordmark" href="#top" aria-label="Entropy LLP">
          <svg className="mark" viewBox="-8 -8 192 120" aria-hidden="true">
            <use href="#e-mark" />
          </svg>
          <span className="wm-text">
            Entropy<span>LLP</span>
          </span>
        </a>
        <div className="nav-right">
          <nav className="nav-links" aria-label="Primary">
            <a href="#bharattruck">BharatTruck</a> <a href="#bahi">Bahi</a>{" "}
            <a href="#together">How they connect</a>{" "}
            <a
              className="nav-go"
              id="navGo"
              href="https://www.bharattruck.net/?utm_source=entropyllp.com&utm_medium=referral&utm_content=nav"
              target="_blank"
              rel="noopener"
              hidden
            >
              Open BharatTruck{" "}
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
            </a>{" "}
            <a className="nav-cta" href="#contact">
              Talk to us
            </a>
          </nav>
          <details className="nav-menu" id="navMenu">
            <summary className="swap" aria-label="Menu">
              <svg
                className="a"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M2.5 5.5h11M2.5 10.5h11" />
              </svg>{" "}
              <svg
                className="b"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 4l8 8M12 4l-8 8" />
              </svg>
            </summary>
            <nav aria-label="Sections">
              <a href="#bharattruck">BharatTruck</a> <a href="#bahi">Bahi</a>{" "}
              <a href="#together">How they connect</a>{" "}
              <a
                className="out"
                href="https://www.bharattruck.net/?utm_source=entropyllp.com&utm_medium=referral&utm_content=menu"
                target="_blank"
                rel="noopener"
              >
                bharattruck.net{" "}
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
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
