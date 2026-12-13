// The "FourSteps" block of the Entropy LLP landing page. Markup only: what it does on scroll, click and load is wired in
// ../behaviour, and its styles are in ../landing.css.
export function FourSteps() {
  return (
    <section className="band" aria-label="How Entropy works">
      <div className="band-track">
        <div className="band-pin">
          <div className="wrap">
            <div className="band-top">
              <div>
                <div className="band-kicker">How Entropy builds</div>
                <blockquote>Every product we make follows the same four steps.</blockquote>
              </div>
              <canvas id="field" aria-hidden="true" />
            </div>
            <div className="steps4">
              <div>
                <span className="n" aria-hidden="true">
                  1
                </span>
                <b>Measure</b>
                <p>
                  See where the time, money and paper actually go. Every trip tracked, every invoice
                  and payment recorded.
                </p>
              </div>
              <div>
                <span className="n" aria-hidden="true">
                  2
                </span>
                <b>Reduce</b>
                <p>
                  Cut the phone calls, follow-ups and double entry. Reminders and status updates go
                  out on their own.
                </p>
              </div>
              <div>
                <span className="n" aria-hidden="true">
                  3
                </span>
                <b>Lock in</b>
                <p>
                  Make records hold. Trip terms confirmed through DigiLocker; books closed with a
                  period lock.
                </p>
              </div>
              <div>
                <span className="n" aria-hidden="true">
                  4
                </span>
                <b>Order</b>
                <p>
                  What's left is a business you can read at a glance, on a phone or at the desk.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
