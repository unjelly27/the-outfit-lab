const modelItems = {
  tops: [1, 2, 3, 4, 5, 6],
  bottoms: [1, 2, 3, 4, 5, 12],
  shoes: [1, 2, 3, 10, 19, 20],
  bags: [1, 2, 3, 5, 9, 16]
};
const modelMoods = {
  "Old Money": [1, 1, 1, 1],
  Streetwear: [6, 5, 2, 2],
  "Soft Girl": [4, 12, 3, 3],
  "Minimal Chic": [3, 3, 1, 2],
  "Date Night": [2, 4, 3, 1]
};
const modelAssets = "assets/model/";
const modelImages = new Map();
let modelRender = 0;

function supportsModel(id, category) {
  return modelItems[category].some(number => id === `${category}-${number}`);
}

function loadModelAsset(id) {
  if (modelImages.has(id)) return modelImages.get(id);
  const image = new Image();
  image.src = `${modelAssets}${id}.webp`;
  const loaded = image.decode().then(() => image).catch(error => {
    modelImages.delete(id);
    throw error;
  });
  modelImages.set(id, loaded);
  return loaded;
}

async function renderModel() {
  const request = ++modelRender;
  const frame = byId("model-frame");
  const message = byId("model-message");
  const status = byId("model-status");
  const unsupported = categories.filter(category => !supportsModel(state.outfit[category], category));
  if (unsupported.length) {
    frame.hidden = true;
    frame.removeAttribute("aria-busy");
    message.hidden = false;
    status.textContent = `Model layers are unavailable for your current ${unsupported.join(", ")}.`;
    return;
  }

  const ids = categories.map(category => state.outfit[category]);
  message.hidden = true;
  frame.setAttribute("aria-busy", "true");
  try {
    const [portrait, ...layers] = await Promise.all(["portrait", ...ids].map(loadModelAsset));
    if (request !== modelRender) return;
    const base = frame.querySelector(".model-base");
    if (!base.hasAttribute("src")) base.src = portrait.src;
    categories.forEach((category, index) => {
      const slot = frame.querySelector(`[data-layer="${category}"]`);
      if (slot === layers[index]) return;
      const image = layers[index];
      image.dataset.layer = category;
      image.alt = catalog.find(item => item.id === ids[index]).name;
      slot.replaceWith(image);
    });
    frame.hidden = false;
  } catch {
    if (request !== modelRender) return;
    frame.hidden = true;
    message.hidden = false;
    status.textContent = "The model preview couldn’t load. You can retry or switch to Flat Lay.";
  } finally {
    if (request === modelRender) frame.removeAttribute("aria-busy");
  }
}

function setModelView(onModel) {
  state.onModel = onModel;
  if (!onModel) modelRender++;
  pressed(byId("flat-view"), !onModel);
  pressed(byId("model-view"), onModel);
  byId("studio-canvas").classList.toggle("model-active", onModel);
  byId("outfit").hidden = onModel;
  byId("model-pane").hidden = !onModel;
  const note = byId("model-note");
  note.hidden = !onModel;
  note.textContent = "Model View uses a smaller wardrobe and its own mood combinations.";
  renderGallery();
  gallery.scrollTop = 0;
  renderOutfit();
}

function initModelView() {
  byId("flat-view").onclick = () => setModelView(false);
  byId("model-view").onclick = () => setModelView(true);
  byId("compatible-look").onclick = () => chooseMood("Old Money");
}
