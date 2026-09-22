const chapters = [
  {
    title: 'The Forgotten<br>Ruins', plain: 'The Forgotten Ruins', image: 'assets/ruins.webp',
    alt: 'A road leading towards the forgotten ruins in the wilds of Merania', role: 'ERIC · COMBAT AND PLATFORMING',
    description: 'Eric ventures into the forgotten ruins to recover the first shard of Seraphim. The quest begins with combat and perilous platforming.',
    objective: 'Find the first shard of the sword'
  },
  {
    title: 'The Whispering<br>Catacombs', plain: 'The Whispering Catacombs', image: 'assets/catacombs.webp',
    alt: 'A dark stone corridor lit by torches in the catacombs', role: 'CHRISTIAN · STEALTH AND LIGHT TRAPS',
    description: 'Christian slips through the Whispering Catacombs while hiding from the guards. Light traps, platforms and a stone seal stand between him and the shard.',
    objective: 'Uncover the secret of the catacombs'
  },
  {
    title: 'The Enchanted<br>Forest', plain: 'The Enchanted Forest', image: 'assets/forest.webp',
    alt: 'A sunlit forest path winding among ancient trees', role: 'LYS · MUSIC, MEMORY AND FOREST TRIALS',
    description: 'Lys follows the signs of nature. Trials of melody and memory guide her along enchanted paths towards the third shard.',
    objective: 'Recover the final shard of Seraphim'
  },
  {
    title: 'The Royal<br>Forge', plain: 'The Royal Forge', image: 'assets/forge.webp',
    alt: 'A forge with an anvil, tools and a glowing furnace', role: 'BEN · FOUR STAGES OF FORGING',
    description: 'Ben reunites the three recovered shards in the Royal Forge. Heat, alignment, hammering and tempering determine the strength of the blade.',
    objective: 'Reforge Seraphim, the Sword of Light'
  },
  {
    title: 'The Last<br>King', plain: 'The Last King', image: 'assets/last-king.webp',
    alt: 'The rocky land before the gates of Advorton', role: 'ERIC · THE FINAL BATTLE',
    description: 'With Seraphim reforged, Eric reaches the gates of Advorton. Edward, the Last King, awaits him there for the final third-person battle.',
    objective: 'Defeat Edward and save Merania'
  }
];

let selected = 0;
let renderToken = 0;
const $ = (id) => document.getElementById(id);
const tiles = [...document.querySelectorAll('[data-level]')];
const mainImage = $('gallery-image');
const lightbox = $('lightbox');

function showChapter(index, scrollTile = false) {
  selected = (index + chapters.length) % chapters.length;
  const token = ++renderToken;
  const data = chapters[selected];
  const count = String(selected + 1).padStart(2, '0');
  mainImage.classList.add('changing');
  const image = new Image();
  image.onload = () => {
    if (token !== renderToken) return;
    mainImage.src = data.image;
    mainImage.alt = data.alt;
    mainImage.classList.remove('changing');
  };
  image.onerror = () => { if (token === renderToken) mainImage.classList.remove('changing'); };
  image.src = data.image;
  $('chapter').innerHTML = `CHAPTER ${['I','II','III','IV','V'][selected]} <span>${count} / 05</span>`;
  $('level-title').innerHTML = data.title;
  $('level-role').textContent = data.role;
  $('level-description').textContent = data.description;
  $('level-objective').textContent = data.objective;
  $('art-count').textContent = `${count} / 05`;
  $('gallery-progress').innerHTML = `${count} <i></i> 05`;
  tiles.forEach((tile, i) => {
    tile.classList.toggle('active', i === selected);
    tile.setAttribute('aria-pressed', String(i === selected));
  });
  if (scrollTile) tiles[selected].scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
  if (lightbox.open) updateLightbox();
}

function updateLightbox() {
  const data = chapters[selected];
  $('lightbox-title').textContent = data.plain;
  $('lightbox-image').src = data.image;
  $('lightbox-image').alt = data.alt;
  $('lightbox-count').textContent = `${String(selected + 1).padStart(2, '0')} / 05`;
}

tiles.forEach((tile, i) => tile.addEventListener('click', () => showChapter(i)));
$('prev').addEventListener('click', () => showChapter(selected - 1, true));
$('next').addEventListener('click', () => showChapter(selected + 1, true));
$('zoom').addEventListener('click', () => { updateLightbox(); lightbox.showModal(); });
$('lightbox-close').addEventListener('click', () => lightbox.close());
$('lightbox-prev').addEventListener('click', () => showChapter(selected - 1));
$('lightbox-next').addEventListener('click', () => showChapter(selected + 1));
lightbox.addEventListener('click', (event) => { if (event.target === lightbox) lightbox.close(); });
document.addEventListener('keydown', (event) => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  const tag = document.activeElement?.tagName;
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;
  if (lightbox.open || document.activeElement?.closest('.gallery, .chapter-list')) {
    event.preventDefault();
    showChapter(selected + (event.key === 'ArrowRight' ? 1 : -1), !lightbox.open);
  }
});
