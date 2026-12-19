const gallery = byId("gallery");
const search = byId("search");
const favorites = byId("favorites");
let categoryButtons;

function toggleFavorite(item, heart) {
  if (state.favorites.has(item.id)) state.favorites.delete(item.id);
  else state.favorites.add(item.id);
  try {
    localStorage.setItem(favoriteKey, JSON.stringify([...state.favorites]));
  } catch {
    // Favorites are still usable for this visit when browser storage is unavailable.
  }

  if (state.favoritesOnly) {
    const moveFocus = document.activeElement === heart;
    const entry = heart.parentElement;
    const neighbor = entry.nextElementSibling ?? entry.previousElementSibling;
    renderGallery();
    if (moveFocus) (gallery.querySelector(`[data-favorite="${neighbor?.dataset.item}"]`) ?? favorites).focus();
  } else {
    pressed(heart, state.favorites.has(item.id));
  }
}

function renderGallery() {
  const matches = catalog.filter(item =>
    item.category === state.category &&
    (!state.onModel || supportsModel(item.id, item.category)) &&
    item.name.toLowerCase().includes(state.query) &&
    (!state.favoritesOnly || state.favorites.has(item.id))
  );

  gallery.replaceChildren();
  byId("empty").textContent = matches.length ? "" : state.query ?
    "No pieces match your search." : "No favorites in this category yet.";

  for (const item of matches) {
    const entry = document.createElement("li");
    entry.dataset.item = item.id;
    const piece = button("", () => selectItem(item), "piece");
    piece.dataset.item = item.id;
    piece.disabled = true;
    pressed(piece, item.id === state.outfit[item.category]);

    const photo = element("span", "product-image");
    const preview = itemImage(item, "");
    preview.addEventListener("load", () => { piece.disabled = false; }, { once: true });
    photo.append(preview);
    piece.append(photo, element("span", "piece-name", item.name));

    const heart = button("♥", () => toggleFavorite(item, heart), "heart");
    heart.dataset.favorite = item.id;
    heart.setAttribute("aria-label", `Favorite ${item.name}`);
    pressed(heart, state.favorites.has(item.id));
    entry.append(piece, heart);
    gallery.append(entry);
  }
}

function switchCategory(category) {
  if (state.category !== category) state.query = search.value = "";
  state.category = category;
  search.placeholder = `Search ${category}`;
  categoryButtons.forEach((control, index) => pressed(control, categories[index] === category));
  gallery.setAttribute("aria-label", `${category[0].toUpperCase()}${category.slice(1)}`);
  renderGallery();
  gallery.scrollTop = 0;
}

function initWardrobe() {
  categoryButtons = renderOptions("categories", categories, switchCategory);
  search.addEventListener("input", () => {
    state.query = search.value.trim().toLowerCase();
    renderGallery();
    gallery.scrollTop = 0;
  });
  favorites.addEventListener("click", () => {
    state.favoritesOnly = !state.favoritesOnly;
    pressed(favorites, state.favoritesOnly);
    renderGallery();
    gallery.scrollTop = 0;
  });
}
