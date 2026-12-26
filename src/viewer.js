// Draws the foil of a card over its picture. Loaded by foild.js.

const HOME = document.currentScript.src;
const asset = (path) => new URL("assets/" + path, HOME).href;

globalThis["Foild:viewer"] = async (element, current) => {
  const id = element.printing.split("/").map(encodeURIComponent).join("/");
  const [json, frames] = await Promise.all([id && cardObject(id), specialFrames()]);
  if (!current()) return;
  const card = json && foild.parseCard(json, frames, element.getAttribute("side") === "back");
  if (!card) {
    element.label("Card not found", false);
    element.dispatchEvent(new Event("foild-missing", { bubbles: true }));
    return;
  }
  const { picture } = element, { treatments } = card;
  Object.assign(picture, { src: card.imageUrl, alt: card.name });
  await picture.decode();
  if (!current()) return;
  picture.hidden = false;
  element.closed.hidden = true;
  Object.assign(element, { cardName: card.name, treatments: treatments.map(({ label }) => label) });
  element.dispatchEvent(new Event("foild-card", { bubbles: true }));

  if (!treatments.length) return;
  const draw = await attempt("no foil", cover(picture, card, current));
  if (!draw || !current()) return;
  const show = (picked) => {
    element.picked = picked;
    const next = (picked + 1) % treatments.length;
    element.switch.textContent = "\u2726 " + treatments[picked].label;
    element.switch.title = `Show as ${treatments[next].label}`;
    element.switch.onclick = () => show(next);
    return attempt("no foil", draw(treatments[picked].foil));
  };
  element.switch.hidden = !element.hasAttribute("switch") || treatments.length < 2;
  const wanted = element.getAttribute("foil")?.toLowerCase();
  await show(element.picked ?? Math.max(treatments.findIndex(({ label }) => label.toLowerCase() === wanted), 0));
};
