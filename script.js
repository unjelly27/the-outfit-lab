const state = {
  category: "tops",
  onModel: false,
  mood: "Old Money",
  outfit: {},
  query: "",
  favorites: new Set(readList(favoriteKey).filter(id => catalog.some(item => item.id === id))),
  favoritesOnly: false,
  customTitle: "Custom Look"
};

function renderOutfit() {
  renderPieces(byId("outfit"), state.outfit);
  const label = state.mood ?? "Custom Look";
  const [lookTitle, caption] = moods[label] ?? [state.customTitle, "Individual pieces, styled your way."];
  byId("look-mood").textContent = label;
  byId("look-title").textContent = lookTitle;
  byId("look-caption").textContent = state.onModel ? "Styled on Model" : caption;
  moodButtons.forEach(control => {
    control.disabled = state.onModel && !modelMoods[control.textContent];
    const selected = state.onModel ? modelMoods[control.textContent] : moods[control.textContent][2];
    pressed(control, control.textContent === state.mood &&
      selected?.every((number, index) => state.outfit[categories[index]] === `${categories[index]}-${number}`));
  });
  gallery.querySelectorAll(".piece").forEach(control =>
    pressed(control, control.dataset.item === state.outfit[state.category]));
  if (state.onModel) renderModel();
}

function showCustomLook(title = "Custom Look") {
  state.mood = null;
  state.customTitle = title;
  renderOutfit();
}

function selectItem(item) {
  if (!item.image || state.outfit[item.category] === item.id) return;
  state.outfit[item.category] = item.id;
  showCustomLook();
}

function chooseMood(mood) {
  const selection = state.onModel ? modelMoods[mood] : moods[mood][2];
  if (!selection) return;
  state.mood = mood;
  selection.forEach((number, index) => {
    const category = categories[index];
    state.outfit[category] = `${category}-${number}`;
  });
  renderOutfit();
}

function surprise() {
  const choices = categories.map(category => catalog.filter(item => item.category === category &&
    item.image && (!state.onModel || supportsModel(item.id, category))));
  const pick = items => items[Math.floor(Math.random() * items.length)]?.id;
  const next = choices.map((items, index) => pick(items) ?? state.outfit[categories[index]]);

  if (next.every((id, index) => id === state.outfit[categories[index]])) {
    const index = choices.findIndex((items, position) => items.some(item => item.id !== next[position]));
    if (index < 0) return;
    next[index] = pick(choices[index].filter(item => item.id !== next[index]));
  }

  categories.forEach((category, index) => { state.outfit[category] = next[index]; });
  showCustomLook("The Unexpected Edit");
}

const moodButtons = renderOptions("moods", Object.keys(moods), chooseMood);
initWardrobe();
initModelView();
byId("surprise").addEventListener("click", surprise);
chooseMood(state.mood);
switchCategory(state.category);
initLookbook();
