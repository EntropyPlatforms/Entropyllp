// The "Products" block of the Entropy LLP landing page. Markup only: what it does on scroll, click and load is wired in
// ../behaviour, and its styles are in ../landing.css.
export function Products() {
  return (
    <section className="statement" id="products">
      <div className="wrap">
        <div className="statement-grid rv">
          <p>
            Every Indian business runs on paper, payments and phone calls.{" "}
            <span className="dim">We build the systems that bring order to all three.</span>
          </p>
          <aside>
            Two independent products from one team in Mumbai. BharatTruck runs the trucks on the
            road. Bahi runs the business behind them.
          </aside>
        </div>
      </div>
      <div className="wrap" style={{ marginTop: "64px" }}>
        <div className="tiles">
          <a className="tile bt rv" href="#bharattruck">
            <div className="tile-art" aria-hidden="true">
              <div className="app-card tile-card">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "16px 18px",
                    borderBottom: "1px solid #F3F4F6",
                  }}
                >
                  <div>
                    <div className="lbl">Load · BT-2481</div>
                    <div
                      style={{
                        fontWeight: "700",
                        fontSize: "16px",
                        color: "#111827",
                        marginTop: "2px",
                      }}
                    >
                      Bhiwandi → Nagpur
                    </div>
                  </div>
                  <span className="chip transit">In transit</span>
                </div>
                <div style={{ padding: "16px 18px" }}>
                  <div className="bars" style={{ marginTop: "0" }}>
                    <i className="d" />
                    <i className="c" />
                    <i />
                    <i />
                  </div>
                  <div className="steps">
                    <span className="d">Carrier booked</span>
                    <span className="d">In transit</span>
                    <span>Delivered</span>
                    <span>Paid</span>
                  </div>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr",
                    borderTop: "1px solid #F3F4F6",
                    borderBottom: "1px solid #F3F4F6",
                  }}
                >
                  <div className="stat">
                    <div className="lbl">Truck</div>
                    <div className="v" style={{ fontSize: "14px" }}>
                      MH 04 · 32ft
                    </div>
                  </div>
                  <div
                    className="stat"
                    style={{ borderLeft: "1px solid #F3F4F6", borderRight: "1px solid #F3F4F6" }}
                  >
                    <div className="lbl">Distance</div>
                    <div className="v num" style={{ fontSize: "14px" }}>
                      812 km
                    </div>
                  </div>
                  <div className="stat">
                    <div className="lbl">Covered</div>
                    <div className="v num" style={{ fontSize: "14px" }}>
                      46%
                    </div>
                  </div>
                </div>
                <div className="docs">
                  <div className="doc">
                    <span>
                      <svg viewBox="0 0 24 24">
                        <path d="M14 3H6v18h12V7z" />
                        <path d="M14 3v4h4" />
                      </svg>
                      E-way bill
                    </span>
                    <span className="chip paid">Valid · 2 days</span>
                  </div>
                  <div className="doc">
                    <span>
                      <svg viewBox="0 0 24 24">
                        <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" />
                      </svg>
                      Trip ledger
                    </span>
                    <span className="chip paid">3 of 3 signed</span>
                  </div>
                  <div className="doc">
                    <span>
                      <svg viewBox="0 0 24 24">
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                      Proof of delivery
                    </span>
                    <span className="chip done">On arrival</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="tile-meta">
              <div>
                <h3>BharatTruck</h3>
                <p>
                  For fleet operators and the shippers they carry for. Booking to settlement, with
                  every document, in one place.
                </p>
              </div>
              <span className="arrow">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </span>
            </div>
          </a>{" "}
          <a className="tile bh rv" href="#bahi">
            <div className="tile-art" aria-hidden="true">
              <div className="bahi-ui tile-card">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "16px 18px",
                    borderBottom: "1px solid #E2E8F0",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: "Outfit,sans-serif",
                        fontWeight: "700",
                        fontSize: "16px",
                      }}
                    >
                      Tax invoice · INV-0413
                    </div>
                    <div style={{ fontSize: "12px", color: "#64748B" }}>
                      Gupta Traders · IRN generated
                    </div>
                  </div>
                  <span className="badge a">Due in 12 days</span>
                </div>
                <div
                  style={{ padding: "14px 18px", display: "grid", gap: "8px", fontSize: "13px" }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#64748B" }}>Taxable value</span>
                    <span style={{ fontFamily: "var(--mono)", fontWeight: "700" }}>₹36,017</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#64748B" }}>CGST + SGST 18%</span>
                    <span style={{ fontFamily: "var(--mono)", fontWeight: "700" }}>₹6,483</span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      borderTop: "1px solid #E2E8F0",
                      paddingTop: "10px",
                      fontWeight: "700",
                    }}
                  >
                    <span>Total</span>
                    <span style={{ fontFamily: "var(--mono)" }}>₹42,500</span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "8px", padding: "0 18px 16px" }}>
                  <span
                    style={{
                      flex: "1",
                      textAlign: "center",
                      background: "#0B3A78",
                      color: "#fff",
                      borderRadius: "12px",
                      padding: "10px",
                      fontSize: "13px",
                      fontWeight: "600",
                    }}
                  >
                    Send on WhatsApp
                  </span>{" "}
                  <span
                    style={{
                      flex: "1",
                      textAlign: "center",
                      background: "#EBF9F3",
                      color: "#0A8A60",
                      borderRadius: "12px",
                      padding: "10px",
                      fontSize: "13px",
                      fontWeight: "600",
                    }}
                  >
                    UPI link
                  </span>
                </div>
                <div style={{ borderTop: "1px solid #E2E8F0", fontSize: "12.5px" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "10px 18px",
                    }}
                  >
                    <span style={{ color: "#64748B" }}>E-way bill</span>
                    <span className="badge g">Ready</span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "10px 18px",
                      borderTop: "1px solid #F1F5F9",
                    }}
                  >
                    <span style={{ color: "#64748B" }}>Payment reminder</span>
                    <span className="badge s">Goes out in 9 days</span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "10px 18px",
                      borderTop: "1px solid #F1F5F9",
                    }}
                  >
                    <span style={{ color: "#64748B" }}>GSTR-1</span>
                    <span className="badge g">Included</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="tile-meta">
              <div>
                <h3>Bahi</h3>
                <p>
                  For manufacturers, traders and distributors. GST-ready from the first invoice. The
                  owner on the phone, the munim at the desk.
                </p>
              </div>
              <span className="arrow">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
