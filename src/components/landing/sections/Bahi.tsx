// The "Bahi" block of the Entropy LLP landing page. Markup only: what it does on scroll, click and load is wired in
// ../behaviour, and its styles are in ../landing.css.
export function Bahi() {
  return (
    <section className="product bh-sec" id="bahi">
      <div className="wrap">
        <div className="p-head rv">
          <div>
            <div className="p-brand">
              <svg aria-hidden="true">
                <use href="#bahi-logo" />
              </svg>{" "}
              Bahi
            </div>
            <h2>GST-ready from the first invoice.</h2>
          </div>
          <p>
            The business operating system for manufacturers, traders and distributors. The owner
            runs it on a phone. The munim runs it at the desk. The books stay the same.
          </p>
        </div>
        <div className="bh-show rv">
          <div
            className="ledger bahi-ui"
            role="img"
            aria-label="Sample Bahi screen: a ledger statement for one customer, with invoices, a matched UPI payment and the closing balance"
          >
            <div className="ledger-top">
              <div>
                <h4>Gupta Traders</h4>
                <small>Ledger statement · 1 Nov – 4 Dec</small>
              </div>
              <div className="seg">
                <span>Summary</span>
                <span className="on">Statement</span>
                <span>Ageing</span>
              </div>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Entry</th>
                  <th className="hide">Status</th>
                  <th className="r">Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr className="row-b">
                  <td>Opening balance</td>
                  <td className="hide" />
                  <td className="r mono">₹1,04,200</td>
                </tr>
                <tr>
                  <td>
                    <div className="p">
                      <span className="drcr dr">Dr</span>
                      <span>
                        <b>INV-0413</b>
                        <small>Tax invoice · IRN</small>
                      </span>
                    </div>
                  </td>
                  <td className="hide">
                    <span className="badge a">Due 12d</span>
                  </td>
                  <td className="r mono">₹42,500</td>
                </tr>
                <tr>
                  <td>
                    <div className="p">
                      <span className="drcr cr">Cr</span>
                      <span>
                        <b>Payment received</b>
                        <small>UPI · ref 4471</small>
                      </span>
                    </div>
                  </td>
                  <td className="hide">
                    <span className="badge g">Matched</span>
                  </td>
                  <td className="r mono" style={{ color: "#059669" }}>
                    −₹60,000
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="p">
                      <span className="drcr dr">Dr</span>
                      <span>
                        <b>INV-0398</b>
                        <small>Tax invoice · e-way bill</small>
                      </span>
                    </div>
                  </td>
                  <td className="hide">
                    <span className="badge s">In transit</span>
                  </td>
                  <td className="r mono">₹25,300</td>
                </tr>
                <tr className="row-b">
                  <td>Closing balance</td>
                  <td className="hide" />
                  <td className="r mono" style={{ color: "#071A36" }}>
                    ₹1,12,000
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div
            className="phone bahi-ui"
            role="img"
            aria-label="Sample Bahi phone screen: the owner asks in Hinglish how much credit is outstanding, and Bahi answers from the books and offers to send a reminder"
          >
            <div className="screen">
              <div className="ph-bar">
                <span>9:41</span>
                <span>●●● ▮</span>
              </div>
              <div className="ph-head">
                <h5>Ask about your books</h5>
                <small>Hindi, English or Hinglish. Answers come only from your own books.</small>
              </div>
              <div className="chat">
                <div className="bub me">Is mahine kitna udhaar baaki hai?</div>
                <div className="bub ai">
                  <span className="mono">₹4,82,300</span> baaki hai, 23 parties se. Sabse zyada
                  Gupta Traders ka — <span className="mono">₹1,12,000</span>, 45 din purana.
                  Reminder bhej dun?
                </div>
                <div className="bub me">Haan, WhatsApp pe bhejo</div>
              </div>
              <div className="sugg">
                <span>Aaj ki sale kitni hui?</span>
                <span>GSTR-1 ready hai?</span>
              </div>
              <div className="ph-in">
                Bolkar poochiye…
                <i>
                  <svg viewBox="0 0 24 24">
                    <rect x="9" y="3" width="6" height="11" rx="3" />
                    <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
                  </svg>
                </i>
              </div>
            </div>
          </div>
        </div>
        <div className="groups">
          <div className="group rv">
            <h3>Billing & GST</h3>
            <ul>
              <li>
                <b>Invoicing</b>
                <span>
                  Sales and purchase invoices with e-invoice IRN, sent on WhatsApp with a UPI link.
                </span>
              </li>
              <li>
                <b>GST compliance</b>
                <span>
                  E-way bills, GSTR-1 and 3B with one approval, and GSTR-2B reconciliation.
                </span>
              </li>
              <li>
                <b>Sales & POS</b>
                <span>Sales orders and counter billing, with a clean day close.</span>
              </li>
            </ul>
          </div>
          <div className="group rv">
            <h3>Money & stock</h3>
            <ul>
              <li>
                <b>Receivables</b>
                <span>Payment reminders, ageing and cash-flow forecasts.</span>
              </li>
              <li>
                <b>Catalogue & stock</b>
                <span>Products, warehouses and an append-only stock ledger.</span>
              </li>
              <li>
                <b>CRM & SRM</b>
                <span>Customer and supplier records, RFQs and supplier links.</span>
              </li>
            </ul>
          </div>
          <div className="group rv">
            <h3>Owner & munim</h3>
            <ul>
              <li>
                <b>Owner's view</b>
                <span>A decision feed with voice input in Hindi, Hinglish and Marathi.</span>
              </li>
              <li>
                <b>Accountant ready</b>
                <span>A desk interface for the munim and CA, with Tally export.</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="p-next rv">
          <p>See Bahi with a month of your own invoices.</p>
          <a
            className="btn btn-primary"
            href="https://wa.me/918840307904?text=Hi%2C%20I%27d%20like%20a%20demo%20of%20Bahi."
          >
            Ask for a Bahi demo
          </a>
        </div>
      </div>
    </section>
  );
}
