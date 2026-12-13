import { fourSteps } from "./field";
import { handoff } from "./handoff";
import { intro } from "./intro";
import { mapTruck, navOffer, phoneMenu, reveals, roleTabs } from "./page";
import { createScope } from "./scope";
import { truckScene } from "./truckScene";

/**
 * Brings the landing page to life once it is on screen, and returns the function that takes it all down again.
 * The markup works without any of this: every scene is an addition to a page that already reads top to bottom.
 */
export function startLanding(root: HTMLElement) {
  const scope = createScope(root);
  const nav = scope.find("#nav");
  if (!nav) return () => {};

  // .js switches the page from its no-script layout (everything listed) to the scripted one (tabs, reveals)
  root.classList.add("js");
  scope.cleanup(() => root.classList.remove("js"));

  intro(scope, nav);
  phoneMenu(scope);
  mapTruck(scope);
  reveals(scope);
  navOffer(scope, nav);
  roleTabs(scope);
  fourSteps(scope, nav);
  truckScene(scope, nav);
  handoff(scope);

  return () => scope.end();
}
