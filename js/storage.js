const favoriteKey = "outfitLabFavorites";
const storageKey = "outfitLabLooks";

function readList(key) {
  try {
    const stored = JSON.parse(localStorage.getItem(key));
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

function readLooks() {
  return readList(storageKey).filter(look =>
    typeof look?.id === "string" && typeof look.name === "string" &&
    look.name.trim() && look.name.length <= 40 && categories.every(category =>
      catalog.some(item => item.category === category && item.id === look.items?.[category]))
  );
}

function writeLooks(looks, status) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(looks));
  } catch {
    status.textContent = "This browser couldn’t update your saved looks.";
    return false;
  }
  return true;
}
