import { useEffect, useRef } from "react";

import "./landing.css";
import { startLanding } from "./behaviour";
import { Bahi } from "./sections/Bahi";
import { BharatTruck } from "./sections/BharatTruck";
import { Contact } from "./sections/Contact";
import { FourSteps } from "./sections/FourSteps";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { IntroCanvas } from "./sections/IntroCanvas";
import { Products } from "./sections/Products";
import { Symbols } from "./sections/Symbols";
import { Together } from "./sections/Together";

// The landing page lays itself out in real pixels and pins sections to the window, so the large-monitor zoom that
// styles.css puts on <html> is switched off while this page is mounted. Reduced motion also means no smooth scroll.
const PAGE_CSS = "html{zoom:1}@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}";

// Runs before first paint, straight after the wrapper opens. The opening animation plays only at the top of the
// page, with script on and motion allowed; everything it hides is keyed off the .intro class this sets. If the rest
// of the page's script has not arrived a few seconds later, the class comes off so the page is never left hidden.
const INTRO_GATE = `(function(){try{var el=document.currentScript.parentElement;if(location.hash||matchMedia('(prefers-reduced-motion: reduce)').matches)return;el.classList.add('intro');setTimeout(function(){if(!el.classList.contains('js'))el.classList.remove('intro')},6000)}catch(e){}})()`;

/** The Entropy LLP landing page: intro, hero, the two products, how Entropy builds, and contact. */
export function Landing() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => (root.current ? startLanding(root.current) : undefined), []);

  return (
    // The script above and the page's behaviour add state classes to this element (intro, intro-go, js), so the
    // class list on the client is allowed to differ from what the server sent.
    <div className="el" ref={root} suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: INTRO_GATE }} />
      <style dangerouslySetInnerHTML={{ __html: PAGE_CSS }} />
      <IntroCanvas />
      <Symbols />
      <Header />
      <main id="top">
        <Hero />
        <Products />
        <BharatTruck />
        <FourSteps />
        <Bahi />
        <Together />
        <Contact />
      </main>
    </div>
  );
}
