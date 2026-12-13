/**
 * Everything the landing page's script attaches to the outside world goes through a scope, so that leaving the
 * page (or React's double mount in development) takes all of it down again: listeners, observers, timers and
 * animation frames.
 */
export function createScope(root: HTMLElement) {
  let alive = true;
  const undo: Array<() => void> = [];

  return {
    /** The page's wrapper. It also carries the state classes: js, intro, intro-go. */
    root,
    /** The reader asked for reduced motion: scenes are drawn finished and nothing is pinned. */
    still: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    get alive() {
      return alive;
    },

    find<T extends Element = HTMLElement>(selector: string) {
      return root.querySelector<T>(selector);
    },
    all<T extends Element = HTMLElement>(selector: string) {
      return [...root.querySelectorAll<T>(selector)];
    },

    on<E extends Event = Event>(
      target: EventTarget,
      type: string,
      listener: (event: E) => void,
      options?: AddEventListenerOptions,
    ) {
      target.addEventListener(type, listener as EventListener, options);
      undo.push(() => target.removeEventListener(type, listener as EventListener, options));
    },
    off<E extends Event = Event>(target: EventTarget, type: string, listener: (event: E) => void) {
      target.removeEventListener(type, listener as EventListener);
    },

    /** requestAnimationFrame that does nothing once the page is gone. */
    frame(callback: FrameRequestCallback) {
      return requestAnimationFrame((now) => {
        if (alive) callback(now);
      });
    },
    later(callback: () => void, ms: number) {
      const id = window.setTimeout(() => {
        if (alive) callback();
      }, ms);
      undo.push(() => window.clearTimeout(id));
    },

    seen(
      target: Element,
      callback: IntersectionObserverCallback,
      options?: IntersectionObserverInit,
    ) {
      const observer = new IntersectionObserver(callback, options);
      observer.observe(target);
      undo.push(() => observer.disconnect());
      return observer;
    },
    resized(target: Element, callback: () => void) {
      const observer = new ResizeObserver(callback);
      observer.observe(target);
      undo.push(() => observer.disconnect());
      return observer;
    },

    /** Something else to do when the page goes away. */
    cleanup(fn: () => void) {
      undo.push(fn);
    },
    end() {
      alive = false;
      undo.splice(0).forEach((fn) => fn());
    },
  };
}

export type Scope = ReturnType<typeof createScope>;
