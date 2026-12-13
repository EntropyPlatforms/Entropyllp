// The "Together" block of the Entropy LLP landing page. Markup only: what it does on scroll, click and load is wired in
// ../behaviour, and its styles are in ../landing.css.
export function Together() {
  return (
    <section className="together" id="together">
      <div className="wrap">
        <div className="p-head rv">
          <h2>An invoice that books its own truck.</h2>
          <p>
            The two products stay independent, with separate accounts and separate data. When a Bahi
            invoice needs a truck, one action posts it as a load on BharatTruck, and the documents
            move between them at every step of the trip.
          </p>
        </div>
        <div className="flow rv">
          <div className="flow-card">
            <div className="top">
              <span className="who">
                <svg>
                  <use href="#bahi-logo" />
                </svg>
                Bahi
              </span>
              <span className="chip blue">Needs a truck</span>
            </div>
            <div className="lbl">INV-0413 · Gupta Traders</div>
            <div className="big">₹42,500</div>
            <div className="rows">
              <div>
                Ship to<b>Nagpur</b>
              </div>
              <div>
                Goods<b>Pharma cartons · 14 t</b>
              </div>
            </div>
          </div>
          <div className="flow-mid">
            <div className="line" />
            <span className="pill">Post a load →</span>
            <span className="back">
              ← e-way bill · POD
              <br />
              trip ledger
            </span>
          </div>
          <div className="flow-card">
            <div className="top">
              <span className="who">
                <svg>
                  <use href="#bt-logo" />
                </svg>
                BharatTruck
              </span>
              <span className="chip transit">In transit</span>
            </div>
            <div className="lbl">Load BT-2481</div>
            <div className="big">Bhiwandi → Nagpur</div>
            <div className="rows">
              <div>
                Truck<b>MH 04 · 32ft</b>
              </div>
              <div>
                Tracking link<b>Shared with buyer</b>
              </div>
            </div>
          </div>
        </div>
        <div className="facts">
          <div className="rv">
            <b>Separate accounts</b>
            <span>Use one without the other. Nobody is pushed into both.</span>
          </div>
          <div className="rv">
            <b>Separate data</b>
            <span>Each business owns its records. Sharing happens per trip, on purpose.</span>
          </div>
          <div className="rv">
            <b>One action between them</b>
            <span>Post a load is the bridge, and the paper trail follows it.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
