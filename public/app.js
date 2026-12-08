// Trailhead front end: fetches the ranked trails and draws a card for each.
import { loadFavorites, toggleFavorite } from './favorites.js';

const grid = document.querySelector('#trails');
const chips = document.querySelectorAll('.chip');
const favorites = loadFavorites();
const colors = { easy: '#34d399', moderate: '#fbbf24', hard: '#fb7185' };

// An elevation profile for each trail: the same shape every time, taller for more climb.
function profile(trail, width = 300, height = 70) {
  let seed = [...trail.id].reduce((sum, c) => (sum * 31 + c.charCodeAt(0)) % 2147483647, 7);
  const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const peaks = [random(), random()].map(at => [0.12 + at * 0.76, 0.35 + random() * 0.65]);
  const climb = 0.3 + (0.65 * trail.gain) / 3400;
  const points = Array.from({ length: 25 }, (_, i) => {
    const x = i / 24;
    const rise = Math.max(...peaks.map(([at, size]) => size * Math.exp(-((x - at) ** 2) / 0.025)));
    return [x * width, height - 4 - (rise * climb + random() * 0.05) * (height - 12)];
  });
  const line = points.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  return { line, area: `${line} L${width} ${height} L0 ${height} Z` };
}

function card(trail) {
  const color = colors[trail.difficulty];
  const { line, area } = profile(trail);
  return `
    <article class="card">
      <svg class="profile" viewBox="0 0 300 70" preserveAspectRatio="none">
        <linearGradient id="fill-${trail.id}" x2="0" y2="1">
          <stop offset="0" stop-color="${color}" stop-opacity=".5"/>
          <stop offset="1" stop-color="${color}" stop-opacity="0"/>
        </linearGradient>
        <path d="${area}" fill="url(#fill-${trail.id})"/>
        <path d="${line}" fill="none" stroke="${color}" stroke-width="2" vector-effect="non-scaling-stroke"/>
      </svg>
      <button class="heart" data-id="${trail.id}" aria-pressed="${favorites.has(trail.id)}">♥</button>
      <div class="body">
        <span class="badge ${trail.difficulty}">${trail.difficulty}</span>
        <h2>${trail.name}</h2>
        <div class="region">${trail.region} · <span class="stars">★ ${trail.rating}</span></div>
        <div class="facts">
          <span><b>${trail.miles}</b> mi</span>
          <span><b>${trail.gain.toLocaleString()}</b> ft</span>
          <span><b>${trail.hours}</b> h</span>
        </div>
      </div>
    </article>`;
}

async function show(difficulty = '') {
  const query = difficulty ? `?difficulty=${difficulty}` : '';
  const trails = await fetch(`/api/trails${query}`).then(r => r.json());
  grid.innerHTML = trails.map(card).join('');
}

grid.addEventListener('click', event => {
  const heart = event.target.closest('.heart');
  if (!heart) return;
  heart.setAttribute('aria-pressed', toggleFavorite(favorites, heart.dataset.id));
});

chips.forEach(chip => chip.addEventListener('click', () => {
  chips.forEach(c => c.classList.toggle('active', c === chip));
  show(chip.dataset.difficulty);
}));

show();
