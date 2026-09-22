const chapters = [
  {
    title: 'The Forgotten<br>Ruins', plain: 'The Forgotten Ruins', image: 'assets/ruins.webp',
    alt: 'Az elfeledett romokhoz vezető út Merania vidékén', role: 'ERIC · HARC ÉS PLATFORMJÁTÉK',
    description: 'Eric az elfeledett romok közé indul, hogy megszerezze Seraphim első darabját. A küldetés harccal és ügyességi akadályokkal kezdődik.',
    objective: 'Az első karddarab megtalálása'
  },
  {
    title: 'The Whispering<br>Catacombs', plain: 'The Whispering Catacombs', image: 'assets/catacombs.webp',
    alt: 'Fáklyákkal megvilágított, sötét kőfolyosó a katakombákban', role: 'CHRISTIAN · LOPAKODÁS ÉS FÉNYCSAPDÁK',
    description: 'Christian az őrök elől rejtőzve halad a suttogó katakombákban. Fénycsapdák, platformok és egy kőpecsét állnak közte és a szilánk között.',
    objective: 'A katakombák titkának megfejtése'
  },
  {
    title: 'The Enchanted<br>Forest', plain: 'The Enchanted Forest', image: 'assets/forest.webp',
    alt: 'Napfényes, öreg fák között kanyargó erdei ösvény', role: 'LYS · ZENE, EMLÉKEZET ÉS ERDEI PRÓBÁK',
    description: 'Lys a természet jelzéseit követi. A dallamok és az emlékezet próbái vezetik át az elvarázsolt ösvényeken a harmadik szilánkig.',
    objective: 'Seraphim utolsó darabjának megszerzése'
  },
  {
    title: 'The Royal<br>Forge', plain: 'The Royal Forge', image: 'assets/forge.webp',
    alt: 'Kovácsműhely üllővel, szerszámokkal és izzó kemencével', role: 'BEN · KOVÁCSOLÁS NÉGY LÉPÉSBEN',
    description: 'Ben a három megtalált darabot a királyi műhelyben illeszti össze. A hőfok, az igazítás, a kalapálás és az edzés dönt a kard erejéről.',
    objective: 'Seraphim, a Fény Kardjának újrakovácsolása'
  },
  {
    title: 'The Last<br>King', plain: 'The Last King', image: 'assets/last-king.webp',
    alt: 'Advorton erődítményének kapui előtti sziklás táj', role: 'ERIC · VÉGSŐ ÖSSZECSAPÁS',
    description: 'Az újrakovácsolt Seraphimmal Eric eléri Advorton kapuit. Itt Edward, az utolsó király várja a végső, külső nézetű csatában.',
    objective: 'Edward legyőzése és Merania megmentése'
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
  $('chapter').innerHTML = `${['I','II','III','IV','V'][selected]}. FEJEZET <span>${count} / 05</span>`;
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
