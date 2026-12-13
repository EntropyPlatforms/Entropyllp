// The "BharatTruck" block of the Entropy LLP landing page. Markup only: what it does on scroll, click and load is wired in
// ../behaviour, and its styles are in ../landing.css.
export function BharatTruck() {
  return (
    <section className="product bt-sec" id="bharattruck">
      <div className="bt-track">
        <div className="bt-pin">
          <canvas id="btScene" aria-hidden="true" />
        </div>
      </div>
      <div className="wrap">
        <div className="p-head rv">
          <div>
            <div className="p-brand">
              <svg aria-hidden="true">
                <use href="#bt-logo" />
              </svg>{" "}
              BharatTruck
            </div>
            <h2>One login for every load and every truck.</h2>
          </div>
          <p>
            The logistics operating system for fleet operators and the shippers they carry for.
            Every trip runs from booking to settlement in one place, with the documents to prove it.
          </p>
        </div>
        <div className="who-tabs" role="tablist" aria-label="Who uses BharatTruck" hidden>
          <button
            type="button"
            role="tab"
            id="who-ship"
            aria-controls="persona-ship"
            aria-selected="true"
          >
            I ship goods
          </button>{" "}
          <button
            type="button"
            role="tab"
            id="who-fleet"
            aria-controls="persona-fleet"
            aria-selected="false"
            tabIndex={-1}
          >
            I run a fleet
          </button>{" "}
          <button
            type="button"
            role="tab"
            id="who-drive"
            aria-controls="persona-drive"
            aria-selected="false"
            tabIndex={-1}
          >
            I drive a truck
          </button>
        </div>
        <div
          className="shell rv"
          role="img"
          aria-label="Sample BharatTruck screen: a load from Bhiwandi to Nagpur in transit, 46% covered, with its e-way bill, trip ledger and proof of delivery"
        >
          <aside className="rail">
            <div className="rail-brand">
              <svg>
                <use href="#bt-logo" />
              </svg>
              BharatTruck
            </div>
            <a data-pane="2">
              <svg viewBox="0 0 24 24">
                <path d="M3 10.5 12 3l9 7.5V21H3z" />
              </svg>
              Home
            </a>{" "}
            <a className="on" data-pane="0">
              <svg viewBox="0 0 24 24">
                <path d="M21 8 12 3 3 8v8l9 5 9-5z" />
                <path d="m3 8 9 5 9-5M12 13v8" />
              </svg>
              My Loads
            </a>{" "}
            <a>
              <svg viewBox="0 0 24 24">
                <path d="M12 5v14M5 12h14" />
              </svg>
              Post a Load
            </a>{" "}
            <a>
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="10" r="3" />
                <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
              </svg>
              Live Fleet
            </a>
            <div className="sep" />
            <a data-pane="1">
              <svg viewBox="0 0 24 24">
                <rect x="2" y="7" width="12" height="9" rx="1" />
                <path d="M14 10h4l3 3v3h-7z" />
                <circle cx="6" cy="18" r="2" />
                <circle cx="17" cy="18" r="2" />
              </svg>
              Trucks
            </a>{" "}
            <a>
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21a8 8 0 0 1 16 0" />
              </svg>
              Drivers
            </a>{" "}
            <a>
              <svg viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
              Find Work
            </a>{" "}
            <a>
              <svg viewBox="0 0 24 24">
                <path d="M4 19V5M4 19h16M8 15v-4M12 15V8M16 15v-6" />
              </svg>
              Utilisation
            </a>
          </aside>
          <div
            className="main"
            data-label="Sample BharatTruck screen: a load from Bhiwandi to Nagpur in transit, 46% covered, with its e-way bill, trip ledger and proof of delivery"
          >
            <div className="load-head">
              <h4>
                Bhiwandi <span className="ar">→</span> Nagpur{" "}
                <span className="chip transit">In transit</span>
              </h4>
              <span className="meta num">Load BT-2481 · Pharma cartons · 14 t</span>
            </div>
            <div className="app-card map">
              <svg
                className="m"
                viewBox="0 0 600 360"
                preserveAspectRatio="xMidYMid meet"
                style={{ overflow: "visible" }}
                aria-hidden="true"
              >
                <rect x="-600" y="-400" width="1800" height="1160" fill="#EEF2F6" />
                <path
                  d="M-600 240 L0 250 C 120 230, 180 300, 300 270 S 480 180, 600 200 L1200 210"
                  stroke="#fff"
                  strokeWidth="14"
                  fill="none"
                />
                <path
                  d="M70 -400 L80 0 C 120 120, 60 220, 140 360 L160 760"
                  stroke="#fff"
                  strokeWidth="10"
                  fill="none"
                />
                <path
                  d="M430 -400 L420 0 C 400 90, 470 160, 440 360 L430 760"
                  stroke="#fff"
                  strokeWidth="10"
                  fill="none"
                />
                <path
                  d="M-600 95 L0 90 C 200 110, 380 60, 600 80 L1200 70"
                  stroke="#fff"
                  strokeWidth="7"
                  fill="none"
                />
                <path d="M220 -400 L 340 760" stroke="#fff" strokeWidth="6" fill="none" />
                <path
                  d="M520 360 C 540 300, 590 280, 600 260"
                  stroke="#DCE7D5"
                  strokeWidth="40"
                  fill="none"
                  opacity=".8"
                />
                <ellipse cx="190" cy="40" rx="70" ry="26" fill="#D5E6F3" />
                <path
                  id="route"
                  d="M118 272 C 180 258, 210 205, 280 192 S 400 156, 450 122 S 492 98, 504 88"
                  stroke="#2563EB"
                  strokeWidth="5"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M118 272 C 180 258, 210 205, 280 192 S 400 156, 450 122 S 492 98, 504 88"
                  stroke="#2563EB"
                  strokeOpacity=".18"
                  strokeWidth="14"
                  strokeLinecap="round"
                  fill="none"
                />
                <g>
                  <circle cx="118" cy="272" r="13" fill="#16A34A" />
                  <text
                    x="118"
                    y="277"
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="700"
                    fill="#fff"
                    fontFamily="Geist,sans-serif"
                  >
                    A
                  </text>
                </g>
                <g>
                  <circle cx="504" cy="88" r="13" fill="#DC2626" />
                  <text
                    x="504"
                    y="93"
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="700"
                    fill="#fff"
                    fontFamily="Geist,sans-serif"
                  >
                    B
                  </text>
                </g>
                <g id="truckDot" transform="translate(296 188.8)">
                  <circle r="15" fill="#2563EB" fillOpacity=".2" />
                  <circle r="8" fill="#fff" />
                  <circle r="5.5" fill="#2563EB" />
                </g>
              </svg>
              <div className="float">
                <span>
                  <b>Near Jalna, NH-753F</b>
                  <br />
                  <span style={{ color: "#6B7280" }}>Updated 40s ago · 58 km/h</span>
                </span>
                <span className="live">Live</span>
              </div>
            </div>
            <div className="side">
              <div className="app-card stats">
                <div className="stat">
                  <div className="lbl">Truck</div>
                  <div className="v">MH 04 · 32ft</div>
                </div>
                <div className="stat">
                  <div className="lbl">Driver</div>
                  <div className="v">R. Yadav</div>
                </div>
                <div className="stat">
                  <div className="lbl">Distance</div>
                  <div className="v num">812 km</div>
                </div>
                <div className="stat">
                  <div className="lbl">Covered</div>
                  <div className="v num">46%</div>
                </div>
              </div>
              <div className="app-card timeline">
                <div
                  style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
                >
                  <span style={{ fontSize: "13.5px", fontWeight: "600", color: "#111827" }}>
                    Trip status
                  </span>
                  <span style={{ fontSize: "12px", color: "#6B7280" }}>ETA tomorrow, 11:30</span>
                </div>
                <div className="bars">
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
              <div className="app-card docs">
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
                    Trip ledger · DigiLocker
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
          <div
            className="main"
            hidden
            data-label="Sample BharatTruck screen: a fleet of four trucks with their drivers and trip status, and a return load offered for the truck that would otherwise come back empty"
          >
            <div className="load-head">
              <h4>
                Trucks <span className="chip blue">4 registered</span>
              </h4>
              <span className="meta num">2 on trips · 1 unloading · 1 at the yard</span>
            </div>
            <div className="app-card fleet">
              <div className="fl-row fl-head">
                <span>Truck</span>
                <span>Driver</span>
                <span>Where</span>
                <span>Status</span>
              </div>
              <div className="fl-row">
                <b>MH 04 · 32ft</b>
                <span>R. Yadav</span>
                <span>Near Jalna</span>
                <span className="chip transit">In transit</span>
              </div>
              <div className="fl-row">
                <b>MH 12 · 20ft</b>
                <span>S. Patil</span>
                <span>Dhule bypass</span>
                <span className="chip transit">In transit</span>
              </div>
              <div className="fl-row">
                <b>GJ 05 · 32ft</b>
                <span>A. Khan</span>
                <span>Nagpur</span>
                <span className="chip pending">Unloading</span>
              </div>
              <div className="fl-row">
                <b>MH 43 · 24ft</b>
                <span>Unassigned</span>
                <span>Bhiwandi yard</span>
                <span className="chip done">Idle</span>
              </div>
            </div>
            <div className="side">
              <div className="app-card offer">
                <div className="lbl">Return load for GJ 05</div>
                <div className="offer-route">Nagpur → Bhiwandi</div>
                <div className="offer-meta num">Steel coils · 18 t · loads tomorrow</div>
                <div className="offer-foot">
                  <b className="num">₹38,500</b>
                  <span className="mock-btn">Accept load</span>
                </div>
              </div>
              <div className="app-card stats">
                <div className="stat" style={{ borderBottom: "0" }}>
                  <div className="lbl">Utilisation</div>
                  <div className="v num">78%</div>
                </div>
                <div className="stat" style={{ borderBottom: "0" }}>
                  <div className="lbl">Empty km</div>
                  <div className="v num">12%</div>
                </div>
              </div>
              <div className="app-card agent">
                <span className="ai-tag">AI</span>
                <span>3 balance reminders sent on WhatsApp today.</span>
              </div>
            </div>
          </div>
          <div
            className="main"
            hidden
            data-label="Sample BharatTruck screen: a driver's trip from Bhiwandi to Nagpur, with the trip ledger signed, the e-way bill valid for two days, and delivery photos still to take"
          >
            <div className="load-head">
              <h4>
                Bhiwandi <span className="ar">→</span> Nagpur{" "}
                <span className="chip transit">Your trip</span>
              </h4>
              <span className="meta num">MH 04 · 32ft · 438 km to go</span>
            </div>
            <div className="app-card todo">
              <div className="td done">
                <i>✓</i>
                <span>
                  <b>Loaded at Bhiwandi</b>
                  <small>Yesterday, 18:40 · 14 t pharma cartons</small>
                </span>
              </div>
              <div className="td done">
                <i>✓</i>
                <span>
                  <b>Trip ledger signed</b>
                  <small>Shipper, fleet owner and you, through DigiLocker</small>
                </span>
              </div>
              <div className="td now">
                <i>3</i>
                <span>
                  <b>E-way bill valid for 2 days</b>
                  <small>Running late? Extend it from here.</small>
                </span>
                <span className="mock-btn ghost">Extend</span>
              </div>
              <div className="td">
                <i>4</i>
                <span>
                  <b>Photos on arrival</b>
                  <small>Take them at the unloading point to close the trip.</small>
                </span>
              </div>
            </div>
            <div className="side">
              <div className="app-card offer">
                <div className="lbl">Next stop</div>
                <div className="offer-route">Nagpur, MIDC Hingna</div>
                <div className="offer-meta num">ETA tomorrow, 11:30</div>
                <div className="offer-foot">
                  <span className="mock-btn">Open in Google Maps</span>
                </div>
              </div>
              <div className="app-card shots">
                <div className="lbl">Delivery photos</div>
                <div className="shot-row">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="personas">
          <div className="persona rv" id="persona-ship" role="tabpanel" aria-labelledby="who-ship">
            <div className="who">I ship goods</div>
            <div className="p-lead">
              <h3>Post loads. Track every delivery.</h3>
              <a
                className="go"
                href="https://www.bharattruck.net/?utm_source=entropyllp.com&utm_medium=referral&utm_content=shipper"
                target="_blank"
                rel="noopener"
              >
                Post a load on bharattruck.net{" "}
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
            </div>
            <ul>
              <li>
                <b>Trips & tracking</b>
                <span>Bookings, live GPS and a tracking link for every load.</span>
              </li>
              <li>
                <b>Preferred partners</b>
                <span>Nominate a carrier, who onboards its own trucks and drivers.</span>
              </li>
              <li>
                <b>Proof of delivery</b>
                <span>POD photos, settlement records and trip documents, per trip.</span>
              </li>
            </ul>
          </div>
          <div
            className="persona rv"
            id="persona-fleet"
            role="tabpanel"
            aria-labelledby="who-fleet"
          >
            <div className="who">I run a fleet</div>
            <div className="p-lead">
              <h3>Trucks, drivers and work for the way back.</h3>
              <a
                className="go"
                href="https://www.bharattruck.net/?utm_source=entropyllp.com&utm_medium=referral&utm_content=fleet"
                target="_blank"
                rel="noopener"
              >
                Add your trucks on bharattruck.net{" "}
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
            </div>
            <ul>
              <li>
                <b>Fleet & drivers</b>
                <span>Register trucks by RC and affiliate the drivers who run them.</span>
              </li>
              <li>
                <b>Load marketplace</b>
                <span>Find loads for empty return legs instead of running back light.</span>
              </li>
              <li className="ai">
                <b>AI agent</b>
                <span>
                  Takes load requests, sends status updates and follows up on balances across
                  WhatsApp, app and web.
                </span>
              </li>
            </ul>
          </div>
          <div
            className="persona rv"
            id="persona-drive"
            role="tabpanel"
            aria-labelledby="who-drive"
          >
            <div className="who">I drive a truck</div>
            <div className="p-lead">
              <h3>Run the whole trip from a phone.</h3>
              <a
                className="go"
                href="https://www.bharattruck.net/?utm_source=entropyllp.com&utm_medium=referral&utm_content=driver"
                target="_blank"
                rel="noopener"
              >
                Open your trips on bharattruck.net{" "}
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
            </div>
            <ul>
              <li>
                <b>E-way bills</b>
                <span>Generate and extend them from the truck assigned to the load.</span>
              </li>
              <li>
                <b>Trip ledger</b>
                <span>
                  Every party confirms role and terms through DigiLocker, for payment recovery and
                  legal protection.
                </span>
              </li>
              <li>
                <b>Photos on arrival</b>
                <span>Delivery proof captured where it happens, filed against the trip.</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="hand" id="btGo">
          <div className="hand-copy">
            <h3>Ready to run a trip?</h3>
            <p>BharatTruck lives on its own site. This is the road to it.</p>
            <a
              className="btn btn-line"
              href="https://wa.me/918840307904?text=Hi%2C%20I%27d%20like%20a%20demo%20of%20BharatTruck."
            >
              Ask for a demo first
            </a>
          </div>
          <div className="hand-stage">
            <canvas id="btGoCv" aria-hidden="true" />
            <a
              className="btn btn-primary hand-btn"
              href="https://www.bharattruck.net/?utm_source=entropyllp.com&utm_medium=referral&utm_content=section-end"
              target="_blank"
              rel="noopener"
            >
              Go to bharattruck.net{" "}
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
          </div>
        </div>
      </div>
    </section>
  );
}
