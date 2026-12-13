import type { Scope } from "./scope";

// The small behaviours of the page that are not drawn scenes: the phone menu, the truck dot on the sample map,
// sections fading in as they arrive, the link to bharattruck.net in the top bar, and the "who it's for" tabs.

/** Phone menu: close after choosing a link, on Escape, or on a tap outside. */
export function phoneMenu(scope: Scope) {
  const menu = scope.find<HTMLDetailsElement>("#navMenu");
  if (!menu) return;
  scope.on<MouseEvent>(menu, "click", (e) => {
    if ((e.target as Element).closest("nav a")) menu.open = false;
  });
  scope.on<KeyboardEvent>(window, "keydown", (e) => {
    if (e.key !== "Escape" || !menu.open) return;
    menu.open = false;
    menu.querySelector("summary")?.focus();
  });
  scope.on<MouseEvent>(window, "click", (e) => {
    if (menu.open && !menu.contains(e.target as Node)) menu.open = false;
  });
  scope.cleanup(() => (menu.open = false));
}

/** Truck on the sample map: one short move to the 46% mark when the map comes into view, then it rests. */
export function mapTruck(scope: Scope) {
  const route = scope.find<SVGPathElement>("#route");
  const dot = scope.find<SVGGElement>("#truckDot");
  const map = scope.find(".map");
  if (scope.still || !route || !dot || !map || !route.getTotalLength) return;
  const len = route.getTotalLength();
  const home = dot.getAttribute("transform");
  const at = (f: number) => {
    const p = route.getPointAtLength(len * f);
    dot.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
  };
  at(0.3);
  const seen = scope.seen(
    map,
    (entries) => {
      if (!entries[0].isIntersecting) return;
      seen.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / 4500);
        at(0.3 + 0.16 * (1 - Math.pow(1 - k, 3)));
        if (k < 1) scope.frame(step);
      };
      scope.frame(step);
    },
    { threshold: 0.5 },
  );
  scope.cleanup(() =>
    home === null ? dot.removeAttribute("transform") : dot.setAttribute("transform", home),
  );
}

/** Blocks marked .rv come in once, as they arrive on screen. */
export function reveals(scope: Scope) {
  const blocks = scope.all(".rv");
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        observer.unobserve(e.target);
      }),
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
  );
  blocks.forEach((el) => observer.observe(el));
  scope.cleanup(() => {
    observer.disconnect();
    blocks.forEach((el) => el.classList.remove("in"));
  });
}

/** While the reader is inside the BharatTruck section, the top bar offers the way to its own site. */
export function navOffer(scope: Scope, nav: HTMLElement) {
  const link = scope.find("#navGo");
  const section = scope.find("#bharattruck");
  if (!link || !section) return;
  scope.seen(
    section,
    (entries) => {
      const inside = entries[0].isIntersecting;
      link.hidden = !inside;
      nav.classList.toggle("at-bt", inside);
    },
    { rootMargin: "-45% 0px -45% 0px" },
  );
  scope.cleanup(() => {
    link.hidden = true;
    nav.classList.remove("at-bt");
  });
}

/** Who it's for: each statement swaps the sample screen and the copy under it. Without script all three are listed. */
export function roleTabs(scope: Scope) {
  const list = scope.find(".who-tabs");
  const shell = scope.find(".shell");
  if (!list || !shell) return;
  const tabs = [...list.querySelectorAll<HTMLElement>("[role=tab]")];
  const panes = [...shell.querySelectorAll<HTMLElement>(".main")];
  const copy = scope.all(".persona");
  const rail = [...shell.querySelectorAll<HTMLElement>(".rail a")];
  const label = shell.getAttribute("aria-label");

  const pick = (n: number, focus = false) => {
    tabs.forEach((t, i) => {
      t.setAttribute("aria-selected", String(i === n));
      t.tabIndex = i === n ? 0 : -1;
    });
    panes.forEach((p, i) => (p.hidden = i !== n));
    copy.forEach((c, i) => (c.hidden = i !== n));
    rail.forEach((a) => a.classList.toggle("on", a.dataset.pane === String(n)));
    shell.setAttribute("aria-label", panes[n].dataset.label ?? "");
    if (focus) tabs[n].focus();
  };
  tabs.forEach((tab, i) => {
    scope.on(tab, "click", () => pick(i));
    scope.on<KeyboardEvent>(tab, "keydown", (e) => {
      const to =
        e.key === "ArrowRight"
          ? i + 1
          : e.key === "ArrowLeft"
            ? i - 1
            : e.key === "Home"
              ? 0
              : e.key === "End"
                ? tabs.length - 1
                : null;
      if (to === null) return;
      e.preventDefault();
      pick((to + tabs.length) % tabs.length, true);
    });
  });
  list.hidden = false;
  pick(0);
  // back to how the markup is written: tabs hidden, the first screen shown, all three descriptions listed
  scope.cleanup(() => {
    pick(0);
    list.hidden = true;
    copy.forEach((c) => (c.hidden = false));
    if (label === null) shell.removeAttribute("aria-label");
    else shell.setAttribute("aria-label", label);
  });
}
