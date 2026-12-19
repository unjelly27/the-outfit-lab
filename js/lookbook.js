const count = byId("look-count");
const dialog = byId("save-dialog");
const form = byId("save-form");
const saveError = byId("save-error");

function renderLookbook() {
  const looks = readLooks();
  const grid = byId("looks");
  count.textContent = `${looks.length} saved ${looks.length === 1 ? "outfit" : "outfits"}`;
  byId("book-empty").hidden = looks.length > 0;
  grid.replaceChildren();
  for (const look of looks) {
    const card = document.createElement("article");
    card.innerHTML = '<div class="canvas outfit"></div><h2></h2><div class="actions"></div>';
    card.querySelector("h2").textContent = look.name;
    renderPieces(card.querySelector(".outfit"), look.items);
    card.querySelector(".actions").append(button("Open Look", () => {
      state.outfit = { ...look.items };
      showCustomLook(look.name);
      if (state.onModel && categories.some(category => !supportsModel(state.outfit[category], category))) {
        setModelView(false);
      }
      location.hash = "studio";
    }, "save"), button("Delete", () => {
      if (!confirm(`Delete “${look.name}”?`)) return;
      if (writeLooks(readLooks().filter(entry => entry.id !== look.id), count)) renderLookbook();
    }));
    grid.append(card);
  }
}

function showView(event) {
  const showBook = location.hash === "#lookbook";
  byId("studio").hidden = showBook;
  byId("lookbook").hidden = !showBook;
  document.querySelector("nav [aria-current]")?.removeAttribute("aria-current");
  document.querySelector(`nav a[href="#${showBook ? "lookbook" : "studio"}"]`).setAttribute("aria-current", "page");
  if (showBook) renderLookbook();
  if (event) byId(showBook ? "lookbook-title" : "studio-title").focus();
}

function initLookbook() {
  byId("start-styling").onclick = () => { location.hash = "studio"; };
  byId("save-look").onclick = () => {
    form.reset();
    saveError.textContent = "";
    byId("save-status").textContent = "";
    dialog.showModal();
  };
  for (const control of dialog.querySelectorAll("[data-close]")) control.onclick = () => dialog.close();
  form.onsubmit = event => {
    event.preventDefault();
    if (!dialog.open) return;
    const name = byId("look-name").value.trim().slice(0, 40);
    if (!name) {
      saveError.textContent = "Enter a name for your look.";
      return;
    }
    const id = crypto.getRandomValues(new Uint32Array(4)).join("-");
    const look = { id, name, items: { ...state.outfit } };
    if (!writeLooks([look, ...readLooks()], saveError)) return;
    dialog.close();
    byId("save-status").textContent = `“${name}” saved to My Lookbook.`;
  };
  window.addEventListener("hashchange", showView);
  showView();
}
