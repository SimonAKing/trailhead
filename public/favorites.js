// Saved trails, kept on this device.
const KEY = 'trailhead.favorites';

export function loadFavorites() {
  return new Set(JSON.parse(localStorage.getItem(KEY) ?? '[]'));
}

export function toggleFavorite(favorites, id) {
  favorites.has(id) ? favorites.delete(id) : favorites.add(id);
  localStorage.setItem(KEY, JSON.stringify([...favorites]));
  return favorites.has(id);
}
