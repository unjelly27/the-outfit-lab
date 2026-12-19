const byId = id => document.getElementById(id);

function element(tag, className, text = "") {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

function itemImage(item, alt, onError) {
  const unavailable = () => element("span", "image-pending", "Image unavailable");
  if (!item.image) return unavailable();

  const image = new Image();
  image.alt = alt;
  image.addEventListener("error", () => {
    item.image = null;
    image.replaceWith(unavailable());
    onError?.(unavailable());
  }, { once: true });
  image.src = item.image;
  return image;
}

function button(label, action, className = "") {
  const control = element("button", className, label);
  control.type = "button";
  control.addEventListener("click", action);
  return control;
}

function pressed(control, active) {
  control.setAttribute("aria-pressed", String(active));
}

function renderOptions(id, options, action) {
  const container = byId(id);
  return options.map(option => {
    const label = option[0].toUpperCase() + option.slice(1);
    const control = button(label, () => action(option));
    container.append(control);
    return control;
  });
}

function renderPieces(target, selection) {
  for (const category of categories) {
    const id = selection[category];
    let slot = target.querySelector(`.${category}`);
    if (!slot) {
      slot = element("div", category);
      target.append(slot);
    }
    if (slot.dataset.item === id) continue;
    const item = catalog.find(piece => piece.id === id);
    slot.dataset.item = id;
    // Keep the current piece in place while a replacement image loads.
    const replace = node => {
      if (slot.dataset.item === id) slot.replaceChildren(node);
    };
    const image = itemImage(item, item.name, replace);
    if (!slot.firstChild || !(image instanceof HTMLImageElement) || image.naturalWidth) replace(image);
    else image.addEventListener("load", () => replace(image), { once: true });
  }
}
