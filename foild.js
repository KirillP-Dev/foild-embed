/* Required Notice: Copyright KirillP-Dev (https://github.com/KirillP-Dev/foild-embed). PolyForm Noncommercial License 1.0.0, see LICENSE.md. */

// <foild-card card="fdn/391"> shows a button that loads a foil card, which tilts under the mouse or finger.
// Nothing but this script is loaded before that. The viewer itself is in viewer.js.

// A page may have this script more than once, one for each card.
if (!customElements.get("foild-card")) (() => {
  const HOME = document.currentScript.src;
  let viewer;

  const loadViewer = () => (viewer ??= new Promise((done, fail) => {
    const script = Object.assign(document.createElement("script"), { src: new URL("viewer.js", HOME).href });
    script.addEventListener("load", () => done(globalThis["Foild:viewer"]));
    script.addEventListener("error", () => {
      viewer = undefined;
      script.remove();
      fail(new Error("The viewer can't be loaded"));
    });
    document.head.append(script);
  }));

  customElements.define("foild-card", class extends HTMLElement {
    static observedAttributes = ["card", "foil", "side", "switch"];

    constructor() {
      super();
      // What is inside the element, such as the card's name, is written above the button.
      this.attachShadow({ mode: "open" }).innerHTML = `
        <style>
          :host { display: inline-block; width: 300px; vertical-align: top; }
          :host([hidden]), [hidden] { display: none !important; }
          .card { position: relative; container-type: inline-size; aspect-ratio: 672 / 936; }
          .closed, .switch { color: #fff; background: #1d1a24; border: 1px solid #55505f; }
          .closed, img { border-radius: 4.75% / 3.5%; }
          .closed { box-sizing: border-box; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center;
            gap: 1em; padding: 8%; font: 600 min(16px, 7cqw)/1.3 system-ui, sans-serif; text-align: center; overflow-wrap: anywhere; }
          button { font: 600 15px/1.2 system-ui, sans-serif; cursor: pointer; }
          .open { padding: 0.9em 1.5em; font-size: min(20px, 8cqw); white-space: nowrap; color: #1d1a24; background: #fff; border: 0; border-radius: 3em; }
          .open:hover { background: #dfdae8; }
          button:focus-visible { outline: 3px solid #9d7bea; outline-offset: 3px; }
          button:disabled { opacity: 0.7; cursor: default; }
          img { display: block; width: 100%; height: 100%; touch-action: pan-y; }
          canvas { position: absolute; pointer-events: none; filter: drop-shadow(1px 1px 4px rgba(0, 0, 0, 0.5)); }
          .foild-hidden { opacity: 0; }
          .below { display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-top: 8px; }
          .switch { padding: 0.5em 1.1em; border-radius: 2em; }
          a { display: flex; align-items: center; gap: 0.5em; margin-left: auto; padding: 2px; font: 11px/1.3 system-ui, sans-serif; white-space: nowrap;
            color: inherit; text-decoration: none; opacity: var(--foild-credit, 0.55); }
          a:hover, a:focus-visible { opacity: 1; }
          a i { width: 8px; height: 11px; border-radius: 1.5px; transform: rotate(10deg); background: linear-gradient(150deg, #ec6a66 23%, #f5a65b 0 36%,
            #f6dc78 0 50%, #6dbb8a 0 64%, #5b96dc 0 77%, #9470bf 0); }
        </style>
        <div class="card"><div class="closed"><slot></slot><button type="button" class="open"></button></div><img draggable="false" hidden></div>
        <div class="below"><button type="button" class="switch" hidden></button>
          <a href="https://github.com/KirillP-Dev/Foild" target="_blank" rel="noopener"><i></i>powered by Foild</a></div>`;
      [this.closed, this.button, this.picture, this.switch] = [".closed", ".open", "img", ".switch"].map((name) => this.shadowRoot.querySelector(name));
      this.button.addEventListener("click", () => this.show());
      this.view = new IntersectionObserver((entries) => { if (entries.at(-1).isIntersecting) this.enter(); }, { rootMargin: "200px" });
      this.close();
    }

    connectedCallback() { this.view.observe(this); }

    disconnectedCallback() { this.view.disconnect(); }

    /** The set and number, or Scryfall's id, also when the attribute is a link to the card's page there. */
    get printing() {
      const text = this.getAttribute("card") || "";
      const link = /scryfall\.com\/card\/([^/?#]+)\/([^/?#]+)(?:\/([a-z]{2,3})(?=\/))?/.exec(text);
      return link ? link.slice(1).filter(Boolean).map(decodeURIComponent).join("/") : text.trim();
    }

    attributeChangedCallback() {
      this.changed = true;
      this.showing = undefined;
      // Observing again reports whether the card is in view, once for all attributes that change together.
      this.view.disconnect();
      this.view.observe(this);
    }

    enter() {
      if (this.changed) {
        this.close();
        this.open = this.hasAttribute("autoload");
      }
      // Browsers only keep the newest canvases, so an opened card that lost its own gets another when it comes back into view.
      if (this.open && !this.shadowRoot.querySelector("canvas")) this.show();
    }

    close() {
      this.changed = this.open = false;
      this.picked = undefined;
      this.shadowRoot.querySelector("canvas")?.remove();
      this.picture.removeAttribute("src");
      this.picture.classList.remove("foild-hidden");
      this.picture.hidden = this.switch.hidden = true;
      this.closed.hidden = false;
      this.label("\u2726 View foil", true);
    }

    label(text, enabled) {
      this.button.textContent = text;
      this.button.disabled = !enabled;
    }

    async show() {
      const mine = this.showing = {};
      this.open = true;
      this.label("Loading\u2026", false);
      try {
        const view = await loadViewer();
        await view(this, () => mine === this.showing);
      } catch (error) {
        console.warn("Foild:", error);
        if (mine !== this.showing) return;
        this.open = false;
        this.label("Try again", true);
      }
    }
  });
})();
